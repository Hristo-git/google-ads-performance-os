This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Google Ads API reporting

The dashboard uses Google Ads API v26 through `google-ads-api@26.1.0`.
Use Node.js 22.12+ on the 22.x line, or Node.js 24.x, locally and in the deployment.

- Keep `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and the Ads-scoped
  `GOOGLE_ADS_REFRESH_TOKEN` from the same existing OAuth setup. Verify that
  the Google Cloud project owning the OAuth client has Google Ads API access
  for production accounts. Test access alone is not enough.
- The dashboard no longer sends `GOOGLE_ADS_DEVELOPER_TOKEN`. Some standalone
  diagnostics still read that legacy variable; it does not grant API access.
- Keep `GOOGLE_ADS_LOGIN_CUSTOMER_ID` set to the relevant manager ID when
  accessing accounts through a manager. Keep the existing target account configuration.
- In a preview using the existing secure environment configuration, load
  Campaigns, Daily Stats, and Search Terms for a closed date range on one
  authorized account. Compare spend, clicks and conversions with the same
  account, dates, and filters in Google Ads. Then repeat for the other configured markets.
  Do not paste credentials into tickets, chat, or logs.

If `CLOUD_PROJECT_NOT_APPROVED_FOR_PRODUCTION` is returned, check API
access on the OAuth client's Google Cloud project before rotating credentials.
