# idodiamant.com

Personal one-page website for **Ido Diamant**, built in pure static HTML, CSS, and JavaScript (no build step or runtime dependencies) and hosted on **GitHub Pages**.

## Files

- `index.html` — Semantic page structure, SEO metadata, and Open Graph tags
- `styles.css` — Refined dark engineering design system (responsive down to 360px)
- `script.js` — Active nav highlighting, scroll reveal, timeline filter, mobile drawer, and one-click email copy
- `assets/ido-diamant.jpg` — Web-optimized portrait photo
- `assets/favicon.svg` — Geometric monogram favicon
- `CNAME` — Custom domain binding (`idodiamant.com`) for GitHub Pages
- `.nojekyll` — Serves static assets directly without Jekyll processing

## DNS Setup

### 1. Primary domain (`idodiamant.com`) → GitHub Pages

Configure the following DNS records at your registrar / DNS provider:

| Type | Name / Host | Value |
| :--- | :--- | :--- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `AAAA` *(optional IPv6)* | `@` | `2606:50c0:8000::153` |
| `AAAA` *(optional IPv6)* | `@` | `2606:50c0:8001::153` |
| `AAAA` *(optional IPv6)* | `@` | `2606:50c0:8002::153` |
| `AAAA` *(optional IPv6)* | `@` | `2606:50c0:8003::153` |
| `CNAME` | `www` | `idiamant.github.io` |

Once DNS propagates, enable **Enforce HTTPS** in **Settings → Pages**.

### 2. Secondary domain (`idodiamant.me`) → Redirect to `https://idodiamant.com`

GitHub Pages binds one custom domain per repository. Point `idodiamant.me` and `www.idodiamant.me` via a permanent **`301` redirect** to `https://idodiamant.com` at your DNS provider (e.g., Cloudflare Redirect Rules, Namecheap URL Redirect, or Squarespace Domain Forwarding).
