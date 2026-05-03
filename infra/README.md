# AedifyHQ Website Infrastructure

AWS CDK infrastructure for deploying the AedifyHQ website to S3 + CloudFront + ACM.

## Prerequisites

- Python 3.9+
- AWS CLI configured with `aedifyhq` profile
- AWS CDK CLI installed (`npm install -g aws-cdk`)

## Setup

```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

## Deployment

```bash
# Bootstrap CDK (first time only)
cdk bootstrap --profile aedifyhq

# Deploy the stack
cdk deploy --profile aedifyhq

# View outputs
cdk output --profile aedifyhq
```

## Deployment Steps

1. **Build the website**
   ```bash
   cd ..
   npm install
   npm run build
   ```

2. **Deploy infrastructure**
   ```bash
   cd infra
   cdk deploy --profile aedifyhq
   ```

3. **Upload website to S3**
   ```bash
   aws s3 sync ../out s3://aedifyhq-website-645819131876/ --profile aedifyhq --delete
   ```

4. **Invalidate CloudFront cache**
   ```bash
   aws cloudfront create-invalidation --distribution-id <DISTRIBUTION_ID> --paths "/*" --profile aedifyhq
   ```

## Stack Resources

- **S3 Bucket**: `aedifyhq-website-{account-id}`
  - Private bucket with encryption
  - Versioning disabled
  - Block public access enabled

- **CloudFront Distribution**
  - Origin Access Control (OAC) for secure S3 access
  - HTTPS only (HTTP redirects to HTTPS)
  - Caching optimized for static content
  - Error responses configured for SPA routing

- **ACM Certificate**
  - Domain: `aedifyhq.com`
  - Subject Alternative Names: `www.aedifyhq.com`
  - DNS validation via Route53

- **Route53 Records**
  - A record for `aedifyhq.com` → CloudFront
  - A record for `www.aedifyhq.com` → CloudFront

## Useful Commands

```bash
# List all stacks
cdk list

# Synthesize CloudFormation template
cdk synth

# Diff against deployed stack
cdk diff

# Destroy stack
cdk destroy --profile aedifyhq
```

## Troubleshooting

### Certificate validation fails
- Ensure Route53 hosted zone exists for `aedifyhq.com`
- Check that DNS records are properly configured

### CloudFront returns 403 Forbidden
- Verify S3 bucket policy allows CloudFront access
- Check OAC configuration

### Website shows old content
- Invalidate CloudFront cache: `aws cloudfront create-invalidation --distribution-id <ID> --paths "/*" --profile aedifyhq`

## Cost Estimation

- **S3**: ~$0.023/GB/month (minimal for static site)
- **CloudFront**: ~$0.085/GB (first 10TB/month)
- **Route53**: $0.50/hosted zone/month
- **ACM**: Free

**Estimated monthly cost**: $1-5 for typical traffic

## References

- [AWS CDK Documentation](https://docs.aws.amazon.com/cdk/)
- [CloudFront with S3](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistS3AndCustomOrigins.html)
- [ACM Certificate Validation](https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html)
