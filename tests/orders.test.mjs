import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { randomUUID, createHmac } from 'node:crypto';
import { createRequire } from 'node:module';
import { database } from './database.mjs';

const require = createRequire(new URL('../server/server.js', import.meta.url));
const express = require('express');
const app = express();
const { db, supabase } = await database();
const confirmations = [];
let gatewayOrders = 0;
let payment;
Object.assign(process.env, {
  RAZORPAY_KEY_ID: 'rzp_test_fixture', RAZORPAY_KEY_SECRET: 'local-fixture',
  RAZORPAY_WEBHOOK_SECRET: 'local-webhook', SHIPROCKET_WEBHOOK_TOKEN: 'local-shipping',
});
require('./checkout')(app, {
  supabase,
  verifyFirebaseToken(req, res, next) {
    if (!req.get('authorization')) return res.sendStatus(401);
    req.user = { uid: req.get('authorization') };
    next();
  },
  razorpay: {
    orders: { create: async () => ({ id: 'order_' + ++gatewayOrders }) },
    payments: { fetch: async () => payment },
  },
  onConfirmed: async order => confirmations.push(order.id),
});
const server = app.listen(0, '127.0.0.1');
await new Promise(resolve => server.once('listening', resolve));
after(async () => { server.close(); await db.close(); });

const cart = {
  cartItems: [{ id: 1001, quantity: 2, price: 1 }],
  shippingDetails: { name: 'Test', email: 'test@example.invalid', phone: '9000000000',
    address: 'Example street', city: 'Delhi', state: 'Delhi', pincode: '110001' },
};
async function post(path, body, headers = {}) {
  const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/' + path, {
    method: 'POST', body: JSON.stringify(body),
    headers: { 'content-type': 'application/json', authorization: 'test', 'idempotency-key': randomUUID(), ...headers },
  });
  const result = await response.text();
  return { status: response.status, ...result.startsWith('{') ? JSON.parse(result) : {} };
}
const sign = (value, key = process.env.RAZORPAY_KEY_SECRET) => createHmac('sha256', key).update(value).digest('hex');
const count = async () => (await db.query('select count(*)::int as n from orders')).rows[0].n;

test('test-only guard refuses live keys', () => {
  const id = process.env.RAZORPAY_KEY_ID;
  process.env.RAZORPAY_KEY_ID = 'rzp_live_fixture';
  try { assert.throws(() => require('./checkout')(express(), {}), /test credentials/); }
  finally { process.env.RAZORPAY_KEY_ID = id; }
});

test('auth, quantity, product, minimum and shipping checks run before provider calls', async () => {
  for (const path of ['create-order', 'create-cod-order']) {
    assert.equal((await post(path, cart, { authorization: '' })).status, 401);
    for (const quantity of [0, -1, 1.5, '2', 1, 1001]) {
      assert.equal((await post(path, { ...cart, cartItems: [{ id: 1001, quantity }] })).status, 400);
    }
    for (const cartItems of [[], [null], [{ id: 999999, quantity: 2 }], [...cart.cartItems, ...cart.cartItems]]) {
      assert.equal((await post(path, { ...cart, cartItems })).status, 400);
    }
    for (const invalid of [{ pincode: '000000' }, { phone: '123' }, { email: 'invalid' }, { city: ' ' }]) {
      assert.equal((await post(path, { ...cart, shippingDetails: { ...cart.shippingDetails, ...invalid } })).status, 400);
    }
  }
  assert.equal(gatewayOrders, 0);
  assert.equal(await count(), 1);
});

test('item failure rolls back order and suppresses confirmation', async () => {
  await db.exec('reset role; alter table order_items add constraint fail_fixture check (quantity != 2); set role service_role');
  const before = await count();
  for (const path of ['create-order', 'create-cod-order']) assert.equal((await post(path, cart)).status, 503);
  assert.equal(await count(), before);
  assert.equal(confirmations.length, 0);
  await db.exec('reset role; alter table order_items drop constraint fail_fixture; set role service_role');
});

test('concurrent retries create one COD order, changed data conflicts, different orders get unique numbers', async () => {
  const key = { 'idempotency-key': randomUUID() };
  const retries = await Promise.all(Array.from({ length: 6 }, () => post('create-cod-order', cart, key)));
  assert.ok(retries.every(r => r.status === 200 && r.amount === 25100 && r.dbOrderId === retries[0].dbOrderId));
  assert.equal(confirmations.length, 1);
  const changed = { ...cart, cartItems: [{ id: 1001, quantity: 6 }] };
  assert.equal((await post('create-cod-order', changed, key)).status, 409);
  const separate = await Promise.all(Array.from({ length: 6 }, () => post('create-cod-order', changed)));
  assert.equal(new Set(separate.map(r => r.formattedOrderId)).size, 6);
  assert.ok(separate.every(r => r.amount === 54500));
});

test('prepaid confirmation requires the owner, stored order, signature and exact captured payment', async () => {
  const key = { 'idempotency-key': randomUUID() };
  const order = await post('create-order', cart, key);
  assert.equal(order.amount, 22700);
  assert.equal(order.keyId, process.env.RAZORPAY_KEY_ID);
  assert.equal((await post('create-order', cart, key)).orderId, order.orderId);
  const body = { dbOrderId: order.dbOrderId, razorpay_order_id: order.orderId,
    razorpay_payment_id: 'pay_test', razorpay_signature: sign(order.orderId + '|pay_test') };
  const verify = (changes = {}, headers) => post('verify-payment', { ...body, ...changes }, headers);
  assert.equal((await verify({}, { authorization: 'other' })).status, 400);
  assert.equal((await verify({ razorpay_signature: 'a'.repeat(64) })).status, 400);
  assert.equal((await verify({ razorpay_order_id: 'order_other', razorpay_signature: sign('order_other|pay_test') })).status, 400);
  const valid = { id: 'pay_test', order_id: order.orderId, status: 'captured', captured: true, amount: 22700, currency: 'INR' };
  for (const invalid of [{ currency: 'USD' }, { amount: 1 }, { status: 'authorized' }, { captured: false },
    { amount_refunded: 100 }, { order_id: 'order_other' }]) {
    payment = { ...valid, ...invalid };
    assert.equal((await verify()).status, 409);
  }
  assert.ok(!confirmations.includes(order.dbOrderId));
  payment = valid;
  const event = { event: 'payment.captured', payload: { payment: { entity: valid } } };
  const notify = () => post('razorpay-webhook', event, {
    'x-razorpay-signature': sign(JSON.stringify(event), process.env.RAZORPAY_WEBHOOK_SECRET),
  });
  assert.equal((await post('razorpay-webhook', event)).status, 401);
  const results = await Promise.all([notify(), verify(), verify(), notify()]);
  assert.deepEqual(results.map(r => r.status), [200, 200, 200, 200]);
  assert.equal(confirmations.filter(id => id === order.dbOrderId).length, 1);
  assert.equal((await verify({ razorpay_payment_id: 'pay_new', razorpay_signature: sign(order.orderId + '|pay_new') })).status, 409);
});

test('shipping webhook requires a token and ignores stale events', async () => {
  await db.exec("update orders set shiprocket_order_id='999', shipping_status='PROCESSING' where user_id='legacy'");
  const send = (status, token) => post('shipping-webhook', { order_id: 999, current_status: status }, { 'x-api-key': token });
  assert.equal((await send('SHIPPED', 'wrong')).status, 401);
  const token = process.env.SHIPROCKET_WEBHOOK_TOKEN;
  assert.equal((await send('UNDELIVERED', token)).status, 204);
  for (const status of ['SHIPPED', 'DELIVERED', 'IN TRANSIT', 'CANCELLED']) assert.equal((await send(status, token)).status, 200);
  assert.equal((await db.query("select shipping_status from orders where user_id='legacy'")).rows[0].shipping_status, 'DELIVERED');
});

test('anonymous and authenticated browser roles have no direct access to checkout writes', async () => {
  for (const role of ['anon', 'authenticated']) {
    const result = await db.query("select has_function_privilege($1, 'create_checkout(jsonb,jsonb)', 'execute') as rpc, has_table_privilege($1, 'orders', 'insert') as writes", [role]);
    assert.deepEqual(result.rows[0], { rpc: false, writes: false });
  }
});
