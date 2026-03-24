require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Razorpay = require('razorpay');
const admin = require('firebase-admin');
const { createClient } = require('@supabase/supabase-js');
const PRODUCTS = require('./products');
const { sendOrderConfirmationEmail } = require('./email');

const app = express();

// --- Middleware ---
app.use(cors({ origin: 'http://localhost:3000' })); // Allow frontend
app.use(express.json());

// --- Initialize Firebase Admin SDK ---
const serviceAccount = require(process.env.FIREBASE_SERVICE_ACCOUNT || './firebase-service-account.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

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

// ========================================
// MIDDLEWARE: Verify Firebase Token
// ========================================
async function verifyFirebaseToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'AUTH_REQUIRED: No token provided' });
  }

  try {
    const token = authHeader.split('Bearer ')[1];
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken; // Attach user info (uid, email, phone) to request
    next();
  } catch (error) {
    return res.status(401).json({ error: 'AUTH_FAILED: Invalid or expired token' });
  }
}

// ========================================
// ROUTE: POST /api/create-order
// Creates a Razorpay order after verifying cart on server side
// ========================================
app.post('/api/create-order', verifyFirebaseToken, async (req, res) => {
  try {
    const { cartItems, shippingDetails } = req.body;

    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ error: 'INVALID_CART: Cart is empty' });
    }

    // --- Calculate true total from server-side product prices ---
    let total = 0;
    const verifiedItems = [];

    for (const item of cartItems) {
      const product = PRODUCTS[item.id];
      if (!product) {
        return res.status(400).json({ error: `PRODUCT_NOT_FOUND: ID ${item.id}` });
      }
      const itemTotal = product.price * item.quantity;
      total += itemTotal;
      verifiedItems.push({
        product_id: item.id,
        product_name: product.name,
        quantity: item.quantity,
        price: product.price,
      });
    }

    const shippingCost = total < 349 ? 49 : 0;
    const finalTotal = total + shippingCost;

    // --- Create Razorpay Order ---
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(finalTotal * 100), // Razorpay expects amount in paise
      currency: 'INR',
      receipt: `order_${Date.now()}`,
    });

    // --- Save as PENDING order in Supabase ---
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: req.user.uid,
        total_amount: finalTotal,
        status: 'PENDING',
        shipping_name: shippingDetails.name,
        shipping_email: shippingDetails.email,
        shipping_phone: shippingDetails.phone,
        shipping_address: shippingDetails.address,
        shipping_pincode: shippingDetails.pincode,
        razorpay_order_id: razorpayOrder.id,
      })
      .select()
      .single();

    if (orderError) {
      console.error('Supabase order insert error:', orderError);
      return res.status(500).json({ error: 'DB_ERROR: Failed to create order' });
    }

    // --- Save order items ---
    const orderItemsData = verifiedItems.map(item => ({
      order_id: order.id,
      product_id: item.product_id,
      product_name: item.product_name,
      quantity: item.quantity,
      price: item.price,
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItemsData);

    if (itemsError) {
      console.error('Supabase order_items insert error:', itemsError);
    }

    // --- Return Razorpay order details to frontend ---
    res.json({
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      dbOrderId: order.id,
    });

  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'SERVER_ERROR: Could not create order' });
  }
});

// ========================================
// ROUTE: POST /api/verify-payment
// Verifies Razorpay payment signature
// ========================================
app.post('/api/verify-payment', verifyFirebaseToken, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, dbOrderId } = req.body;
    
    const crypto = require('crypto');
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ error: 'PAYMENT_VERIFICATION_FAILED: Invalid signature' });
    }

    // --- Update order status to PAID ---
    const { error } = await supabase
      .from('orders')
      .update({ 
        status: 'PAID', 
        razorpay_payment_id: razorpay_payment_id,
        paid_at: new Date().toISOString()
      })
      .eq('id', dbOrderId)
      .eq('user_id', req.user.uid); // Ensure user owns this order

    if (error) {
      console.error('Supabase update error:', error);
      return res.status(500).json({ error: 'DB_ERROR: Failed to update order status' });
    }

    // --- Send confirmation email (non-blocking) ---
    try {
      const { data: orderData } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .eq('id', dbOrderId)
        .single();

      if (orderData && orderData.shipping_email) {
        sendOrderConfirmationEmail({
          email: orderData.shipping_email,
          name: orderData.shipping_name,
          orderId: razorpay_order_id,
          items: orderData.order_items,
          totalAmount: orderData.total_amount,
          shippingAddress: orderData.shipping_address,
          pincode: orderData.shipping_pincode,
        });
      }
    } catch (emailErr) {
      console.error('Email trigger error:', emailErr.message);
    }

    res.json({ success: true, message: 'PAYMENT_VERIFIED' });

  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({ error: 'SERVER_ERROR: Could not verify payment' });
  }
});

// ========================================
// ROUTE: GET /api/orders
// Fetches order history for the authenticated user
// ========================================
app.get('/api/orders', verifyFirebaseToken, async (req, res) => {
  try {
    const { data: orders, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*)
      `)
      .eq('user_id', req.user.uid)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Supabase fetch error:', error);
      return res.status(500).json({ error: 'DB_ERROR: Failed to fetch orders' });
    }

    res.json({ orders });

  } catch (error) {
    console.error('Fetch orders error:', error);
    res.status(500).json({ error: 'SERVER_ERROR: Could not fetch orders' });
  }
});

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
