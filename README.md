# indyonorummy.com

An independent, mobile-first information directory about "Yono" apps (Yono Rummy, Yono Games, Yono 777 and others) for users in India. It records what is verified, what is not, the legal position and the risks.

**Editorial position:** India's Promotion and Regulation of Online Gaming Act, 2025 prohibits offering, advertising and facilitating online money games (Rules in force since 1 May 2026). This site therefore has **no APK links, download buttons, referral codes or bonus claims**, and is not affiliated with SBI / YONO by SBI or any developer.

## Quick start
```
npm ci
npm run dev            # http://localhost:4321
npm run build          # type-check + static build to dist/
npm run qa             # post-build SEO/link/compliance checks
npm run validate:data  # app database checks
```
Copy `.env.example` to `.env` to set `PUBLIC_GTM_ID` and `PUBLIC_GSC_VERIFICATION`.

## Documentation
1. [Research findings and keyword map](docs/01-research-and-keyword-map.md)
2. [Architecture](docs/02-architecture.md)
3. [Managing the app database](docs/03-app-management.md)
4. [Publishing guides and updates](docs/04-content-publishing.md)
5. [SEO / AEO / GEO configuration](docs/05-seo-geo-configuration.md)
6. [Analytics (GA4 + GTM)](docs/06-analytics.md)
7. [Deployment and maintenance](docs/07-deployment-and-maintenance.md)
8. [QA report](docs/08-qa-report.md)
