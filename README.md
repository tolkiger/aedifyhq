# AedifyHQ Website

AI-powered websites, automation, and intelligent solutions for growing businesses.

## Build. Automate. Elevate.

### Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **Deployment**: AWS S3 + CloudFront
- **Infrastructure**: AWS CDK (Python)

### Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (static export)
npm run build

# Output will be in the `out/` directory
```

### Deployment

See `/infra` directory for CDK infrastructure code.

```bash
cd infra
pip install -r requirements.txt
cdk bootstrap
cdk deploy
```

### Project Structure

```
aedifyhq/
├── src/
│   └── app/
│       ├── layout.tsx      # Root layout with metadata
│       ├── page.tsx        # Home page
│       └── globals.css     # Global styles
├── public/                 # Static assets
├── next.config.mjs         # Next.js configuration (static export)
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

### Environment

- **Domain**: aedifyhq.com
- **AWS Region**: us-east-1
- **AWS Account**: aedifyhq-master (645819131876)

### License

© 2026 AedifyHQ LLC. All rights reserved.
