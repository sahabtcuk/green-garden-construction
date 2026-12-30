# Green Garden Construction Ltd — Website & Brand Assets

Static multi-page website and print-ready business card assets for **Green Garden Construction Ltd** (Proprietor: **Shafiq**), serving **Luton, United Kingdom** and surrounding areas.

- **Live Site (Vercel)**: https://green-garden-construction.vercel.app
- **Planned Domain**: `www.greengardencons.co.uk`
- **Phone / WhatsApp**: `07440 665880` (`+44 7440 665880`) • Available 24/7

---

## Pages & Structure

| File | Route (Vercel Clean URL) | Description |
| --- | --- | --- |
| `index.html` | `/` | Main homepage with hero, 5 clickable service categories, Our Recent Projects mosaic, Google Reviews bento, Quick Project Planner, FAQ, and Quote Form |
| `fencing-installation.html` | `/fencing-installation` | Fencing Installation page with on-site video & project photos |
| `slabbing-paving.html` | `/slabbing-paving` | Slabbing & Paving page with porcelain pathway video & project photos |
| `concrete-work.html` | `/concrete-work` | Concrete Work page with rendered wall & blockwork retaining wall videos |
| `tree-trimming-garden-care.html` | `/tree-trimming-garden-care` | Tree Trimming & Garden Care page with lawn & tree-cutting videos |
| `garden-shed-house.html` | `/garden-shed-house` | Garden Shed House / Outhouse Building page |
| `styles.css` | — | Shared responsive stylesheet (forest green & warm gold theme, mobile menu, auto-hide header & floating WhatsApp bar) |
| `script.js` | — | Interactive navigation dropdowns, mobile menu, Quick Project Planner, Quote Form validation, Lightbox, Reviews Modal, and scroll auto-hide |
| `vercel.json` | — | Clean URLs config (`cleanUrls: true`, `trailingSlash: false`) |
| `assets/` | — | Website photos and web-optimized `faststart` MP4 project videos |
| `business-cards/` | *(excluded from Vercel deploy via `.vercelignore`)* | Print-ready 600 DPI UK `85mm × 55mm` business card PNGs, 2-page PDF, and scannable QR code SVG |

---

## Local Development

No build step or dependencies are required — this is a pure HTML, CSS, and vanilla JavaScript static site.

```bash
# Clone the repository
git clone https://github.com/sahabtcuk/green-garden-construction.git
cd green-garden-construction

# Serve locally with any static server (e.g. Python or Node)
python3 -m http.server 8080
# or
npx serve .
```

Then open `http://localhost:8080`.

---

## Deploying to Vercel

```bash
vercel --prod
```

Note: `business-cards/` is listed in `.vercelignore` so print design files are kept in Git for the team without being deployed publicly with the website.
