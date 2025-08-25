# PPC Algorithmic Futures — Site

One-page site with backtest metrics, an equity curve image, and a Netlify waitlist form.

## Quick start

```bash
npm i
npm run dev
# open http://localhost:5173
```

## Add your chart image

Place your PNG at:

```
public/chart.png
```

Then visit http://localhost:5173/chart.png to confirm it loads.

## Deploy to Netlify

1. Push this folder to a GitHub repo.
2. In Netlify: **New site -> Import from Git**.
3. Build command: `vite build` | Publish directory: `dist`.
4. Add your custom domain (Namecheap) and provision SSL.
