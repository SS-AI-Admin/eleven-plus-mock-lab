# Deploy the 11+ Mock Lab to Cloudflare

This project is independent from Silicon Squares AI. Its Cloudflare Worker name
is `eleven-plus-mock-lab`.

## 1. Put the project in GitHub

Create an empty private GitHub repository named `eleven-plus-mock-lab`, extract
this ZIP, then run from the extracted folder:

```powershell
git init
git add .
git commit -m "Initial 11+ Mock Lab deployment"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/eleven-plus-mock-lab.git
git push -u origin main
```

## 2. Validate locally

Node.js 22.13 or later is required.

```powershell
npm ci
npm run check:cloudflare
```

The check builds the application and performs a Wrangler dry run. It does not
publish anything.

## 3. Deploy with Wrangler

```powershell
npx wrangler login
npx wrangler whoami
npm run deploy:cloudflare
```

Cloudflare creates a separate Worker named `eleven-plus-mock-lab` and assigns a
`workers.dev` address. The configuration does not reference `siliconsquares.ai`.

## 4. Deploy through Cloudflare Git integration

In Cloudflare, choose **Workers & Pages > Create application > Import a
repository**, select the `eleven-plus-mock-lab` repository, and configure:

- Build command: `npm run build:cloudflare`
- Deploy command: `npx wrangler deploy --config wrangler.jsonc`
- Production branch: `main`
- Root directory: leave blank

Do not select the Silicon Squares AI repository and do not attach the new
Worker to `siliconsquares.ai` or `www.siliconsquares.ai`.

## Data behaviour

Candidate progress is stored only in that browser's local storage. This package
does not create accounts or a central results database. Clearing browser data
removes the saved attempt on that device.
