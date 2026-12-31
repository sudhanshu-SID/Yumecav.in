import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { createHmac } from 'node:crypto';
import { createServer } from 'vite';
import { chromium } from 'playwright-core';

const require = createRequire(new URL('../server/server.js', import.meta.url));
const express = require('express');
import { database } from './database.mjs';

const { db, supabase } = await database();
const api = express();
const confirmed = [];
process.env.RAZORPAY_KEY_ID = 'rzp_test_local';
process.env.RAZORPAY_KEY_SECRET = 'local-test-only';
require('./checkout')(api, {
  supabase,
  verifyFirebaseToken(req, res, next) {
    if (req.headers.authorization !== 'Bearer test') return res.sendStatus(401);
    req.user = { uid: 'customer' };
    next();
  },
  razorpay: {
    orders: { create: async data => ({ ...data, id: 'order_test' }) },
    payments: { fetch: async id => ({
      id, status: 'captured', captured: true, order_id: 'order_test', currency: 'INR', amount: 22700,
    }) },
  },
  onConfirmed: async order => {
    confirmed.push(order.id);
    await db.query("update orders set shiprocket_order_id='123', shipping_status='PROCESSING' where id=$1", [order.id]);
  },
  trackShipment: async () => ({ etd: '2027-01-04' }),
});

const origin = 'http://127.0.0.1:4194';
const vite = await createServer({
  server: { host: '127.0.0.1', port: 4194, strictPort: true },
  define: { 'import.meta.env.VITE_API_URL': JSON.stringify(origin) },
  plugins: [{
    name: 'local-checkout-fixtures',
    configureServer(server) {
      server.middlewares.use((req, res, next) =>
        req.url.startsWith('/api/') ? api(req, res) : next());
    },
  }],
});
let browser;
try {
  await vite.listen();
  browser = await chromium.launch({ channel: 'chrome' });
  for (const [width, cod] of [[390, true], [1366, false]]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.name));
    let scripts = 0;
    let loseResponse = cod;
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (loseResponse && url.origin === origin && url.pathname === '/api/create-cod-order') {
        loseResponse = false;
        assert.equal((await route.fetch()).status(), 200);
        return route.abort();
      }
      if (url.pathname === '/src/auth/firebase.ts') {
        return route.fulfill({ contentType: 'application/javascript', body: `
          const currentUser = { uid: 'customer', getIdToken: async () => 'test' };
          export const auth = { currentUser, onAuthStateChanged(fn) {
            fn(currentUser); return () => {};
          }};
        ` });
      }
      if (url.host === 'checkout.razorpay.com') {
        scripts++;
        const signature = createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
          .update('order_test|pay_test').digest('hex');
        return route.fulfill({ contentType: 'application/javascript', body: `
          window.Razorpay = class {
            constructor(options) { this.options = options; }
            on() {}
            open() { this.options.handler({
              razorpay_order_id: this.options.order_id, razorpay_payment_id: 'pay_test',
              razorpay_signature: '${signature}'
            }); }
          };
        ` });
      }
      return url.origin === origin ? route.continue() : route.abort();
    });
    await page.goto(origin, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    await page.getByPlaceholder(/Search stickers/).fill('Charles Leclerc Orange');
    await page.locator('h4').filter({ hasText: 'Charles Leclerc Orange F1' }).first().click();
    assert.ok(await page.getByRole('button', { name: /Locked/i }).isDisabled());
    await page.locator('button:has(.lucide-plus)').first().click();
    await page.getByRole('button', { name: /Secure Checkout/i }).waitFor();
    async function submitFromSavedCart() {
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.getByRole('button', { name: 'Cart', exact: true }).click();
      await page.getByRole('button', { name: /Secure Checkout/i }).click();
      for (const [key, value] of Object.entries({
        'FULL NAME': 'Test Customer', EMAIL: 'test@example.invalid', PHONE: '9000000000',
        PINCODE: '110001', 'COMPLETE ADDRESS': 'Test address', CITY: 'Delhi', STATE: 'Delhi',
      })) await page.getByPlaceholder(key, { exact: true }).fill(value);
      if (cod) await page.getByText('Cash on Delivery', { exact: false }).first().click();
      await page.locator('form button[type=submit]').click();
    }
    await submitFromSavedCart();
    if (cod) {
      await page.getByText(/Something went wrong/i).waitFor();
      assert.equal(confirmed.length, 1);
      await submitFromSavedCart();
    }
    await page.getByRole('heading', { name: 'Order Confirmed' }).waitFor();
    const { data: order } = await supabase.from('orders').select('*,order_items(*)')
      .eq('id', confirmed.at(-1)).single();
    assert.equal(Number(order.total_amount), cod ? 251 : 227);
    assert.equal(order.status, cod ? 'COD_CONFIRMED' : 'PAID');
    assert.equal(order.order_items[0].quantity, 2);
    assert.equal(order.shiprocket_order_id, '123');
    assert.equal(confirmed.length, cod ? 1 : 2);
    assert.equal(scripts, cod ? 2 : 1);
    await page.waitForFunction(() => localStorage.getItem('yumecav_cart_v2') === '[]');
    await page.getByRole('button', { name: /Continue Shopping/i }).click();
    await page.getByRole('button', { name: 'Account', exact: true }).click();
    await page.getByRole('button', { name: /My Orders/i }).click();
    await page.getByText(new RegExp('YMC-' + String(order.order_number).padStart(5, '0') + ' .*item', 'i')).first().click();
    await page.getByRole('button', { name: /Track Order/i }).click();
    await page.getByText('Live Tracking Updates').waitFor();
    assert.deepEqual(errors, []);
    console.log(width, order.status, order.total_amount, 'passed');
    await page.close();
  }
} finally {
  await browser?.close();
  await vite.close();
  await db.close();
}
