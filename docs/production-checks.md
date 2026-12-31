# Production checks

**Test checkout only.** The application refuses live Razorpay keys. Both prepaid and COD orders created through the new database function are marked as test orders. The server sends no confirmation email and creates no shipment for them. Do not deploy this branch over a live store.

## Local verification

- Run `npm run test:orders`. This runs the migration against a disposable PostgreSQL database with the order table column types and an existing order. It checks access grants, invalid carts, failed item inserts, repeat submissions, concurrent requests, captured payments, webhook authentication and shipping event ordering. The embedded database uses one connection, so these requests do not prove multi-session database behavior.
- Run `npm run test:checkout`. Chrome exercises the real React UI and Express routes against local SQL, with simulated sign-in and provider calls. The COD case drops a successful response and retries after refresh. Two ?79 posters total ?227 prepaid or ?251 COD including shipping.
- Run `npm run dev:sandbox` and visit [localhost:4195](http://localhost:4195) for a manual check with a Firebase test account and Razorpay test checkout. This uses the real test gateway and a disposable database. Use dummy delivery details and test payment methods only. Confirm the same paid order appears in My Orders and in the Razorpay test dashboard. No public webhook is connected to this loopback server.
- Run `npm run test:performance` for the production build and local Chrome checks.

## Deploy to isolated staging first

1. Use a separate Supabase project with the existing schema. Review database triggers, role grants, row policies and legacy order numbers. Back up before changing schema. The migration is incremental and assumes the original tables already exist.
2. Pause old writers. Apply [001_checkout.sql](../server/migrations/001_checkout.sql) once through the SQL editor or the project's migration runner. It takes an exclusive lock on orders, installs a sequence and unique indexes, enables row security and restricts access to the service role. Existing duplicate identifiers stop the migration. Investigate duplicates without deleting order history. Roll back the failed transaction before retrying. After commit, reverting the API alone is unsafe because old writers use different numbering.
3. Set the staging API's Firebase credentials, Supabase settings, Razorpay test credentials and allowed frontend origin. Set the storefront API origin to that staging server. Deploy API and frontend together. Verify `GET /api/checkout-mode` returns test mode. Check that the browser uses the server's test key ID.
4. Configure a separate random `RAZORPAY_WEBHOOK_SECRET` on the server and in the Razorpay test dashboard. Subscribe `POST /api/razorpay-webhook` to `payment.captured`. Verify raw-body delivery, duplicate callbacks, delayed capture and recovery after closing the browser. The route returns 503 without its secret. [Razorpay integration](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/) and [webhook verification](https://razorpay.com/docs/webhooks/validate-test/).
5. Configure a separate `SHIPROCKET_WEBHOOK_TOKEN` and match it to the [Shiprocket webhook key](https://apidocs.shiprocket.in/api/v1/ops/saveWebhook/) using the default `x-api-key` header for `POST /api/shipping-webhook`. Keep production couriers disconnected. Test real sample payloads including order ID mapping and terminal statuses. Missing server configuration returns 503.
6. Verify real Firebase sign-in and account isolation, database writes via PostgREST, simultaneous checkouts from separate connections, failed payments, refunds, abandoned sessions and retries. Verify the order and line items in staging. Tests use a maximum of 1,000 units per item and 200 distinct cart lines as defensive limits. Confirm business limits before launch.

## Before accepting customer money

Implement and exercise durable delivery of email and shipment tasks with retry and reconciliation using non-production providers. The current test-only confirmation hook intentionally skips these tasks. Validate timeouts, rate limits, monitoring, backups, payment reconciliation and traffic capacity in staging. A Razorpay order can remain unpaid if a provider request succeeds but database storage fails. Reconcile these against stored order IDs before release. The checkout token is reused for matching data in one browser tab, not across independent new shopping sessions.

Live checkout needs a separately reviewed release, including the application guard, database test marker, customer messaging and fulfillment integration. Changing keys alone cannot activate it.

## Local performance sample

The first 2.5 seconds after DOM readiness in Chrome requested about 11.3 MB before and 2.3 MB after at 390 px, and 11.5 MB before and 2.8 MB after at 1366 px. These are local encoded resource sizes. External requests were blocked in both runs, so the original CDN-based styles were unavailable in the baseline. The new build includes compiled CSS. These samples do not measure live load time or Core Web Vitals.

The original poster section fetched 147 frames at rest. The updated section fetched 11 at the start and loaded the middle frame when scrolled halfway. Scrolling the full sequence can still download all 23.4 MB. The optimized build's initial JavaScript chunks total about 637 kB minified and 171 kB gzipped; the entry chunk is 129 kB (30 kB gzipped), and no individual chunk exceeds Vite's 500 kB warning threshold. Checkout, account/order overlays and the poster reveal are loaded on demand.
