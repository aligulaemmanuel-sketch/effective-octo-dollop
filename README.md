This is Emmanuel Asuva's Next.js portfolio.

## Public progress gallery

The `/gallery` page is public for everyone. Upload and deletion controls are protected by a server-side owner session.

Gallery media is stored in a public Supabase Storage bucket. Gallery metadata and contact enquiries are stored in Supabase Postgres. The Supabase service-role key is used only by server routes and must never be exposed to the browser.

1. Create a public Storage bucket named `portfolio-gallery` (or set `SUPABASE_STORAGE_BUCKET` to the name of your existing public bucket).
2. Run `supabase/migrations/20261205_portfolio_tables.sql` in the Supabase SQL Editor.
3. Configure `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET`, and `ADMIN_PASSWORD` in the server environment. `MEDIA_ADMIN_SECRET` is optional.

Copy `.env.example` to `.env.local` for local development, then run:

```bash
npm run dev
```

## Deploy on Render

This app must run as a **Node web service** because it uses Next.js route handlers and server-rendered pages.

1. Push this project directory to a GitHub repository.
2. In Render, choose **New → Blueprint** and connect that repository. Render reads `render.yaml`.
3. During Blueprint setup, provide `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and a strong `ADMIN_PASSWORD` in Render's secret prompts. Never commit secret values. If your bucket is not named `portfolio-gallery`, update `SUPABASE_STORAGE_BUCKET`.
4. Confirm the service URL is `https://emmanuel-asuva-portfolio.onrender.com`. If Render assigns a different URL, update `NEXT_PUBLIC_SITE_URL` in the service environment and redeploy.
5. Optionally add `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` in the Render environment if Google Analytics is configured.

The Blueprint uses Render's free web-service plan. Free instances may spin down after inactivity, so the first request can take longer. Uploaded media persists in Supabase Storage, not on the Render instance.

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

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load Geist.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
