# Sheger Gebeta · website and live QR menu

A Next.js 16 (App Router, TypeScript) website for **Sheger Gebeta** with two public pages:

- `/` — the restaurant landing page
- `/menu` — the live QR menu, or `/menu?table=<key>` for a table-specific QR code

The website has **no database and no copy of the menu**. Its server reads the live
menu from the Elixir backend through two read-only routes:

- `GET /public/menu?table=<key>` — categories, visible products, selling prices, menu images and resolved table label
- `GET /public/media/<hash>` — menu photos referenced by visible products

Product names, menu names, descriptions, photos, prices and table QR keys are all
managed in the Sheger Gebeta ERP. A price change in Products appears on the menu
immediately; there is no publish step.

## Run locally

Requirements: Node.js 20+ and the Sheger Gebeta ERP backend running.

1. Start the ERP backend from the repository root (`npm run backend`). It listens on
   `http://127.0.0.1:4488`.
2. In this folder install and start the website:

   ```bash
   npm install
   npm run dev
   ```

3. Open `http://localhost:3000`.
4. In the ERP, open **Admin → Settings → Website & QR poster settings**, keep
   `http://localhost:3000` and choose **Sync address from website**, adjust the paper
   and QR size if wanted, then save.
5. Open **Table management → QR code** on any table (or **Menu QR** for the whole
   restaurant), then **Download PDF**, **Print**, or **Download all QR posters**.

The defaults need no `.env` file: the website calls `http://127.0.0.1:4488` and
advertises `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` only when you need to change a value.

| Variable | Where it is used | Default | Purpose |
|---|---|---|---|
| `GEBETA_API_URL` | Next.js server only | `http://127.0.0.1:4488` | Address of the Elixir backend. Never sent to the browser. |
| `SITE_URL` | Next.js server | `http://localhost:3000` | Canonical public frontend address used for metadata and returned by `/api/site-info`. |

The site also detects `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` when `SITE_URL`
is unset. On any other host, set `SITE_URL` to the public HTTPS address.

`/api/site-info` returns the canonical frontend address. The ERP’s **Sync address
from website** action calls it, so QR posters use the deployed frontend URL instead
of `localhost`.

## Testing on a phone on the same Wi-Fi

A phone cannot open `localhost` on the restaurant PC. For a LAN test:

1. Start the website on all network interfaces:

   ```bash
   npm run dev:lan
   ```

2. Create `.env.local` (or set the variables in the terminal) with the PC’s LAN address:

   ```env
   SITE_URL=http://192.168.1.50:3000
   GEBETA_API_URL=http://127.0.0.1:4488
   ```

   Replace `192.168.1.50` with the PC’s Wi-Fi/Ethernet IPv4 address. Keep
   `GEBETA_API_URL` on `127.0.0.1` — Next.js calls the backend for the phone.
3. Allow Node.js/port `3000` through Windows Firewall on a private network.
4. In ERP **Website & QR poster settings**, enter `http://192.168.1.50:3000` and use
   **Sync address from website**. The QR preview updates; the dialog will warn if a
   `localhost` address is still in use.
5. Scan the downloaded/printed QR poster with a phone on the same Wi-Fi.

## When hosting later

Host the frontend and the Elixir backend separately (or together), then set:

```env
# Frontend build/runtime
SITE_URL=https://menu.your-domain.com
GEBETA_API_URL=https://api.your-domain.com

# ERP PC before pressing Sync address from website
# The PC must be able to reach https://menu.your-domain.com
```

Only the read-only `/public/menu` and `/public/media/*` routes need to be reachable
from the website server. Do not expose the ERP admin `/rpc` or `/events` routes to
the public internet. The menu is live, so the hosted website needs the Elixir
backend to be online; if it cannot reach the backend, `/menu` shows a friendly
"temporarily unavailable" state and the landing page still loads.

## Landing page content and photos

Edit `src/content/restaurant.ts` for the story, headline, visit details and contact
links. Empty visit fields are hidden rather than replaced with invented data. The
brand mark is derived from `desktop/icons/mark.png` and lives in `public/brand/`.

To use a real hero photo, put the file in `public/` (for example
`public/hero.jpg`) and set `heroImage: "/hero.jpg"` in `restaurant.ts`. Without it,
the page uses the original sharing-platter illustration. Menu photos, names,
descriptions and prices are managed per product in the ERP, not in this file.

## Scripts

```bash
npm run dev        # local development on http://localhost:3000
npm run dev:lan    # development exposed on the local network for phone testing
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
```

## Checks

From the repository root:

```bash
node --test tests/menu.test.js    # backend projection, table keys, assets, settings, backup
node tests/menu-ui.js             # desktop + Android admin product Menu tab and QR posters
```

The root `npm test` suite includes `tests/menu.test.js` alongside the existing ERP
tests. Run `npm run build` in this folder to verify the Next.js production build.
