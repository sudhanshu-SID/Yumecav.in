// Local-only staging. Use real Firebase sign-in and Razorpay TEST checkout with
// an ephemeral database. Never load Supabase, SMTP or shipping integrations.
import { createRequire } from 'node:module';
import { createServer } from 'vite';
import { database } from './database.mjs';

const require = createRequire(new URL('../server/server.js', import.meta.url));
const env = require('dotenv').parse(require('fs').readFileSync('server/.env'));
for (const key of ['RAZORPAY_KEY_ID', 'RAZORPAY_KEY_SECRET', 'FIREBASE_SERVICE_ACCOUNT']) {
  if (env[key]) process.env[key] = env[key];
}
if (!env.RAZORPAY_KEY_ID?.startsWith('rzp_test_')) throw Error('Test mode required');
const Razorpay = require('razorpay');
const api = require('express')();
const { db, supabase } = await database();
api.use((req, res, next) => {
  res.on('finish', () => console.log(req.method, req.path, res.statusCode));
  next();
});
require('./checkout')(api, {
  supabase,
  verifyFirebaseToken: require('./auth'),
  razorpay: new Razorpay({ key_id: env.RAZORPAY_KEY_ID, key_secret: env.RAZORPAY_KEY_SECRET }),
  onConfirmed: async order => console.log('Confirmed test purchase:', order.status, order.total_amount),
});
const vite = await createServer({
  server: { host: 'localhost', port: 4195, strictPort: true, cors: false },
  define: { 'import.meta.env.VITE_API_URL': 'window.location.origin' },
  plugins: [{
    name: 'isolated-sandbox',
    configureServer(server) {
      server.middlewares.use((req, res, next) => req.url.startsWith('/api/') ? api(req, res) : next());
    },
  }],
});
await vite.listen();
console.log('Test checkout ready at http://localhost:4195');
process.on('SIGINT', async () => { await vite.close(); await db.close(); process.exit(); });
