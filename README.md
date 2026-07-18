# BeastIn Gym & Fitness

Premium Next.js 15 marketing website for BeastIn Gym & Fitness, Surat.

## Run locally

1. Install Node.js 20.9 or newer.
2. Run `corepack enable` (optional, enables pnpm).
3. Run `pnpm install`.
4. Run `pnpm dev`.
5. Open `http://localhost:3000`.

## Deploy with Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, select **Add New > Project** and import the repository.
3. Leave the detected framework as **Next.js** and build command as `pnpm build`.
4. Click **Deploy**.

## Update business details

Edit `config/site.ts` to change the phone number, WhatsApp number, address, social URLs, reviews, and other business content.

## Production check

Run `pnpm build` before deploying to confirm the production build succeeds.
