# Emerald Vale Website

The production-ready Emerald Vale marketing website, prepared as a standard Next.js project for GitHub and Vercel.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify a production build

```bash
npm run lint
npm run build
```

## Deploy with Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project**.
3. Import the GitHub repository.
4. Leave the root directory as the repository root.
5. Leave the framework preset as **Next.js** and click **Deploy**.

The included `vercel.json` pins the install command to `npm ci` and the build command to `npm run build`.

No environment variables are required for the current marketing site. The inquiry form is currently a front-end preview; connect it to an inbox, CRM, or form service before using it for public lead capture.
