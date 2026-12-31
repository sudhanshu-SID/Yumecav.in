require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Razorpay = require('razorpay');
const verifyFirebaseToken = require('./auth');
const { createClient } = require('@supabase/supabase-js');
const { trackShipment } = require('./shiprocket');
const registerCheckout = require('./checkout');

const app = express();

// --- Middleware ---
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));

// --- Initialize Supabase (service role key — full access) ---
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// --- Initialize Razorpay ---
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

registerCheckout(app, { verifyFirebaseToken, supabase, razorpay, trackShipment });

// ========================================
// ROUTE: Health Check
// ========================================
app.get('/api/health', (req, res) => {
  res.json({ status: 'ONLINE', timestamp: new Date().toISOString() });
});

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 YUMECAV Backend Server running on port ${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health\n`);
});
