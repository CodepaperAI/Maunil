# Maunil Realtor Blog

Next.js blog landing page and article pages powered by the Uplift AI public blog API.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000/blog`.

## Blog Integration

Set `UPLIFT_API_TOKEN` in `.env.local` or in the deployment environment. The app uses the server-side Uplift endpoint with a bearer token, so the token is not exposed to the browser.

`UPLIFT_REVALIDATE_SECONDS` controls how often Next.js refreshes blog content from Uplift. The default is 300 seconds.
