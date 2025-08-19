# SouqBlock Landing (Vite + React + Tailwind) — Netlify Ready

## Local setup
```bash
npm i
npm run dev
```

## Build
```bash
npm run build
```

## Deploy to Netlify
- New Site from Git (or drag-and-drop the `dist` folder on Netlify Drop).
- Build command: `npm run build`
- Publish directory: `dist`
- Use the provided `netlify.toml` (handles SPA redirects).
- Add your custom domain (souqblock.com) and enable HTTPS.

### Optional environment variables
If you later add APIs (analytics, forms, CMS), set them in Netlify → Site settings → Environment variables.
