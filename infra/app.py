#!/usr/bin/env python3
"""
AedifyHQ Website CDK Application
Deploys S3 + CloudFront + ACM for aedifyhq.com
"""

import aws_cdk as cdk
from website_stack import WebsiteStack

app = cdk.App()

# Deploy the website stack
WebsiteStack(
    app,
    "AedifyHQWebsiteStack",
    env=cdk.Environment(
        account="645819131876",
        region="us-east-1"
    ),
    description="AedifyHQ website infrastructure (S3 + CloudFront + ACM)"
)

app.synth()
