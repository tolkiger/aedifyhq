"""
AedifyHQ Website Stack
Deploys S3 bucket, CloudFront distribution, and ACM certificate
"""

import aws_cdk as cdk
from aws_cdk import (
    aws_s3 as s3,
    aws_cloudfront as cloudfront,
    aws_cloudfront_origins as origins,
    aws_certificatemanager as acm,
    aws_route53 as route53,
    aws_route53_targets as targets,
    core,
)
from constructs import Construct


class WebsiteStack(cdk.Stack):
    def __init__(self, scope: Construct, construct_id: str, **kwargs) -> None:
        super().__init__(scope, construct_id, **kwargs)

        # Get account ID
        account_id = cdk.Stack.of(self).account

        # Create S3 bucket for website content
        website_bucket = s3.Bucket(
            self,
            "WebsiteBucket",
            bucket_name=f"aedifyhq-website-{account_id}",
            block_public_access=s3.BlockPublicAccess(
                block_public_acls=True,
                block_public_policy=True,
                ignore_public_acls=True,
                restrict_public_buckets=True,
            ),
            versioned=False,
            encryption=s3.BucketEncryption.S3_MANAGED,
            enforce_ssl=True,
        )

        # Create Origin Access Control (OAC) for CloudFront
        oac = cloudfront.OriginAccessControl(
            self,
            "WebsiteOAC",
            origin_access_control_name="aedifyhq-website-oac",
        )

        # Create ACM certificate for aedifyhq.com and www.aedifyhq.com
        certificate = acm.Certificate(
            self,
            "WebsiteCertificate",
            domain_name="aedifyhq.com",
            subject_alternative_names=["www.aedifyhq.com"],
            validation=acm.CertificateValidation.from_dns(
                hosted_zone=route53.HostedZone.from_lookup(
                    self,
                    "HostedZone",
                    domain_name="aedifyhq.com",
                )
            ),
        )

        # Create CloudFront distribution
        distribution = cloudfront.Distribution(
            self,
            "WebsiteDistribution",
            default_behavior=cloudfront.BehaviorOptions(
                origin=origins.S3Origin(
                    website_bucket,
                    origin_access_control=oac,
                ),
                viewer_protocol_policy=cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
                cache_policy=cloudfront.CachePolicy.CACHING_OPTIMIZED,
                compress=True,
            ),
            domain_names=["aedifyhq.com", "www.aedifyhq.com"],
            certificate=certificate,
            default_root_object="index.html",
            error_responses=[
                cloudfront.ErrorResponse(
                    http_status=404,
                    response_http_status=200,
                    response_page_path="/index.html",
                    ttl=core.Duration.minutes(5),
                ),
                cloudfront.ErrorResponse(
                    http_status=403,
                    response_http_status=200,
                    response_page_path="/index.html",
                    ttl=core.Duration.minutes(5),
                ),
            ],
            enable_logging=False,
        )

        # Update S3 bucket policy to allow CloudFront access via OAC
        website_bucket.add_to_resource_policy(
            s3.PolicyStatement(
                actions=["s3:GetObject"],
                resources=[website_bucket.arn_for_objects("*")],
                principals=[
                    cloudfront.CloudFrontPrincipal(
                        distribution_arn=distribution.distribution_arn
                    )
                ],
            )
        )

        # Get hosted zone
        hosted_zone = route53.HostedZone.from_lookup(
            self,
            "HostedZoneForRecords",
            domain_name="aedifyhq.com",
        )

        # Create Route53 records
        # A record for aedifyhq.com
        route53.ARecord(
            self,
            "ARecordRoot",
            zone=hosted_zone,
            target=route53.RecordTarget.from_alias(
                targets.CloudFrontTarget(distribution)
            ),
            record_name="aedifyhq.com",
        )

        # A record for www.aedifyhq.com
        route53.ARecord(
            self,
            "ARecordWWW",
            zone=hosted_zone,
            target=route53.RecordTarget.from_alias(
                targets.CloudFrontTarget(distribution)
            ),
            record_name="www.aedifyhq.com",
        )

        # Outputs
        cdk.CfnOutput(
            self,
            "S3BucketName",
            value=website_bucket.bucket_name,
            description="S3 bucket name for website content",
        )

        cdk.CfnOutput(
            self,
            "CloudFrontDistributionId",
            value=distribution.distribution_id,
            description="CloudFront distribution ID",
        )

        cdk.CfnOutput(
            self,
            "CloudFrontDomainName",
            value=distribution.domain_name,
            description="CloudFront distribution domain name",
        )

        cdk.CfnOutput(
            self,
            "WebsiteURL",
            value=f"https://www.aedifyhq.com",
            description="Website URL",
        )
