# YUMECAV | The Curated Aesthetic Platform

YUMECAV has two npm projects. The repository root runs the React storefront with Vite. The Express API runs from `server/` and handles orders, payments and shipping.

## Test a purchase locally

This branch is locked to Razorpay test mode. Install dependencies in both projects as described below, then run `npm run dev:sandbox` at the root. Open [localhost:4195](http://localhost:4195). Use a Firebase test account and test payment details only. The sandbox uses the configured Firebase project and Razorpay test account, with disposable local PostgreSQL storage. Stopping it clears the local orders. No Supabase data, email or courier requests are needed.

The separate API below requires the [checkout migration](server/migrations/001_checkout.sql) on an isolated Supabase staging project. Read the [release checklist](docs/production-checks.md) first. Do not point this test branch at a live store.

## Run locally

Install Node.js and npm. The build was checked with Node.js 22.17.1. Obtain the environment settings from the current owner through a private channel before starting the apps.

In one terminal, from the repository root, start the storefront.

```sh
npm install
npm run dev
```

In a second terminal, from the same root, start the API.

```sh
cd server
npm install
npm run dev
```

Install dependencies on first setup or when they change. Open [the storefront](http://localhost:3000) and check [API health](http://localhost:5000/api/health). The default health response includes `"status": "ONLINE"`. This checks the server process only.

## Where to make changes

Start at [index.html](index.html) for global styles and scripts. [src/index.tsx](src/index.tsx) mounts the authentication and cart providers. [src/App.tsx](src/App.tsx) assembles the page and controls navigation, overlays and checkout state.

| Task | Files |
| --- | --- |
| Change the navigation, footer or cursor | [src/layout](src/layout) |
| Edit homepage sections or the poster animation | [src/home](src/home), including `useImageSequence.ts` |
| Update contact or policy pages | [src/pages](src/pages) |
| Change cards, collections, categories or search | [src/catalog](src/catalog) |
| Edit products, lookbooks, FAQs or community content | [src/data](src/data), exported through [index.ts](src/data/index.ts) |
| Work on sign-in or Firebase setup | [src/auth](src/auth) |
| Work on cart state, drawer, animation or sound | [src/cart](src/cart) |
| Change checkout, confirmation or order history | [src/checkout](src/checkout) and [src/orders](src/orders) |
| Find shared types, price formatting and helper functions | [src/shared](src/shared) |
| Replace static media | [public](public) |

**Product changes span two projects.** The storefront displays [stickers](src/data/stickers.ts) and [posters](src/data/posters.ts). The API looks up each ID in [server/products.js](server/products.js) to calculate the amount charged. Keep IDs, names and prices aligned. Check the package dimensions there when adding a product type.

The root script `extract-frames.mjs` reads `public/poster_reveal.mp4` and clears the existing frame directory before regenerating it. It is separate from the normal build.

## Publish a community photo

From the project root, run `npm run feed:publish -- "path/to/photo.jpg" "Your caption"` with a photo you have permission to feature. JPEG, PNG and WebP files are supported. The command writes an optimized local copy under `public/feed/` and puts the post first in [public/feed.json](public/feed.json). The first five entries appear on the homepage. To remove a post, delete its entry from the JSON and deploy again. Old image files stay on disk until removed separately.

Commit the new photo and the JSON together and deploy the storefront normally. The Live Feed checks the published file every minute while the section is nearby and the tab is visible. Configure the host to revalidate `/feed.json` rather than cache it indefinitely. Visitors can refresh manually or open a full photo. The Instagram link opens the brand profile. Posts are curated manually.

Run `npm run test:discovery` to build and check category navigation and feed updates in desktop and mobile Chrome.

## Follow an order

[server/server.js](server/server.js) initializes clients. [auth.js](server/auth.js) verifies Firebase tokens and [checkout.js](server/checkout.js) registers the routes.

| Request | Implementation |
| --- | --- |
| Razorpay checkout | [createOrder.js](server/routes/createOrder.js) handles `POST /api/create-order`, then [verifyPayment.js](server/routes/verifyPayment.js) handles `POST /api/verify-payment` |
| Cash on delivery | [createOrder.js](server/routes/createOrder.js) handles `POST /api/create-cod-order` |
| Customer order history | [orderHistory.js](server/routes/orderHistory.js) handles `GET /api/orders` |
| Tracking and shipping updates | [shipping.js](server/routes/shipping.js) handles `GET /api/track/:orderNumber` and GET/POST requests to `/api/shipping-webhook` |

Checkout and order history use Firebase ID tokens. The server stores orders and line items in Supabase. Test orders skip confirmation email and fulfillment. The existing integrations are in [email.js](server/email.js) and [shiprocket.js](server/shiprocket.js).

## Configuration and ownership transfer

- **Storefront** — Configure the root `.env.local` using the names in [src/env.d.ts](src/env.d.ts). Set `VITE_API_URL` to the API origin without a trailing slash. Its default is `http://localhost:5000`. Values prefixed with `VITE_` are visible in the browser.
- **API** — Keep credentials in `server/.env` or the API host's environment. Set `FRONTEND_URL` to the storefront origin for CORS. It defaults to `http://localhost:3000`. The default `PORT` is 5000.
- **Firebase Admin** — Supply `FIREBASE_SERVICE_ACCOUNT` as JSON or a module path resolved from `server/auth.js`. The fallback file is `server/firebase-service-account.json`.
- **Database and payments** — Configure `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`. The server returns the public test key ID. The browser no longer needs a separate Razorpay environment setting.
- **Email and shipping** — Configure `SMTP_USER`, `SMTP_PASS`, `SHIPROCKET_EMAIL`, `SHIPROCKET_PASSWORD` and, if needed, `SHIPROCKET_PICKUP_LOCATION`.

Transfer access to the repository, domain, hosting projects, Firebase, Supabase, Razorpay, the sending mailbox and Shiprocket. Confirm that the existing database contains the `orders` and `order_items` tables and that the shipping webhook points to the API. Keep private credentials out of Git.

## Browser checks

Install dependencies in both projects and have Google Chrome available. From the root, run these commands separately.

- `npm run test:orders` checks the migration, permissions, checkout validation, retries, payment verification and webhooks against local PostgreSQL.
- `npm run test:checkout` uses a local development server on port 4194. Chrome exercises search, the minimum order, quantity changes, persistence, checkout, confirmation, history and tracking. The Express route handlers run with local PostgreSQL and simulated authentication, payment, email and shipping. No real orders are placed.
- `npm run test:performance` builds the storefront and previews it on port 4193. It checks local resource sizes, styling, horizontal overflow and poster frame loading at two viewport widths. External requests are blocked. The 2.5-second sample varies with the random hero posters.

See [production checks](docs/production-checks.md) for the limits of these tests and outstanding launch work.

## Build and deploy

Run `npm run build` at the root to type-check and build into `dist/`. Run `npm run preview` to inspect that build locally. For Vercel, import the repository with the storefront at the root and configure the frontend environment before building.

Start the separate API with `npm start` from `server/`. Check that the deployed frontend and API origins match the settings above. For a full handover check, use test accounts and sandbox services to verify sign-in, cart persistence after refresh, both checkout paths, order history and tracking.

---

© 2025 YUMECAV. "DEFAULT IS DEATH."
