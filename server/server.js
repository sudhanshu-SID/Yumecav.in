require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Razorpay = require('razorpay');
const admin = require('firebase-admin');
const { createClient } = require('@supabase/supabase-js');
const PRODUCTS = require('./products');
const { getPackageDimensions } = require('./products');
const { sendOrderConfirmationEmail } = require('./email');
const { createShiprocketOrder, trackShipment } = require('./shiprocket');

// --- Helper: Format Order ID ---
function formatOrderId(id) {
  return `YMC-${String(id).padStart(5, '0')}`;
}

const app = express();

// --- Middleware ---
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));
app.use(express.json());

// --- Initialize Firebase Admin SDK ---
let serviceAccount;
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  try {
    // If it's a raw JSON string (like in Render)
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  } catch (e) {
    // Fallback if they provided a path instead
    serviceAccount = require(process.env.FIREBASE_SERVICE_ACCOUNT);
  }
} else {
  serviceAccount = require('./firebase-service-account.json');
}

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


    // --- Apply shipping fee ---
    const shippingCost = total < 399 ? 69 : 0;
    const finalTotal = total + shippingCost;

    // --- Run Razorpay and DB fetch concurrently to save time ---
    const [razorpayOrder, maxOrderResponse] = await Promise.all([
      razorpay.orders.create({
        amount: Math.round(finalTotal * 100), // Razorpay expects amount in paise
        currency: 'INR',
        receipt: `order_${Date.now()}`,
      }),
      supabase
        .from('orders')
        .select('order_number')
        .not('order_number', 'is', null)
        .order('order_number', { ascending: false })
        .limit(1)
        .single()
    ]);

    const nextOrderNumber = (maxOrderResponse?.data?.order_number || 0) + 1;

    // --- Save as PENDING order in Supabase ---
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: req.user.uid,
        total_amount: finalTotal,
        status: 'PENDING',
        order_number: nextOrderNumber,
        shipping_name: shippingDetails.name,
        shipping_email: shippingDetails.email,
        shipping_phone: shippingDetails.phone,
        shipping_address: shippingDetails.address,
        shipping_city: shippingDetails.city,
        shipping_state: shippingDetails.state,
        shipping_pincode: shippingDetails.pincode,
        razorpay_order_id: razorpayOrder.id,
        payment_method: 'prepaid',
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
// ROUTE: POST /api/create-cod-order
// Creates a COD order (no Razorpay needed)
// ========================================
app.post('/api/create-cod-order', verifyFirebaseToken, async (req, res) => {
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

    // --- Apply shipping fee ---
    const shippingCost = total < 399 ? 69 : 0;

    // --- Apply 15% COD surcharge (calculated on product total, not shipping) ---
    const codSurcharge = Math.round(total * 0.15);
    const finalTotal = total + shippingCost + codSurcharge;

    // --- Get next order number ---
    const { data: maxOrderResponse } = await supabase
      .from('orders')
      .select('order_number')
      .not('order_number', 'is', null)
      .order('order_number', { ascending: false })
      .limit(1)
      .single();

    const nextOrderNumber = (maxOrderResponse?.order_number || 0) + 1;

    // --- Save COD order in Supabase ---
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: req.user.uid,
        total_amount: finalTotal,
        status: 'COD_CONFIRMED',
        payment_method: 'cod',
        order_number: nextOrderNumber,
        shipping_name: shippingDetails.name,
        shipping_email: shippingDetails.email,
        shipping_phone: shippingDetails.phone,
        shipping_address: shippingDetails.address,
        shipping_city: shippingDetails.city,
        shipping_state: shippingDetails.state,
        shipping_pincode: shippingDetails.pincode,
      })
      .select()
      .single();

    if (orderError) {
      console.error('Supabase COD order insert error:', orderError);
      return res.status(500).json({ error: 'DB_ERROR: Failed to create COD order' });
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

    const formattedOrderId = formatOrderId(nextOrderNumber);

    // --- Send confirmation email (non-blocking) ---
    try {
      if (shippingDetails.email) {
        sendOrderConfirmationEmail({
          email: shippingDetails.email,
          name: shippingDetails.name,
          orderId: formattedOrderId,
          items: verifiedItems,
          totalAmount: finalTotal,
          shippingAddress: shippingDetails.address,
          pincode: shippingDetails.pincode,
        });
      }
    } catch (emailErr) {
      console.error('COD email trigger error:', emailErr.message);
    }

    // --- Create Shiprocket order as COD (non-blocking) ---
    try {
      const packageDims = getPackageDimensions(verifiedItems);
      console.log(`🚚 Creating COD Shiprocket order for ${formattedOrderId}...`);

      const shiprocketResult = await createShiprocketOrder({
        orderId: formattedOrderId,
        orderDate: new Date().toISOString(),
        customerName: shippingDetails.name,
        customerEmail: shippingDetails.email,
        customerPhone: shippingDetails.phone,
        shippingAddress: shippingDetails.address,
        shippingCity: shippingDetails.city,
        shippingState: shippingDetails.state,
        shippingPincode: shippingDetails.pincode,
        items: verifiedItems,
        totalAmount: finalTotal,
        packageDimensions: packageDims,
        paymentMethod: 'COD',
      });

      if (shiprocketResult && shiprocketResult.shiprocketOrderId) {
        await supabase
          .from('orders')
          .update({
            shiprocket_order_id: String(shiprocketResult.shiprocketOrderId),
            shipment_id: shiprocketResult.shipmentId ? String(shiprocketResult.shipmentId) : null,
            awb_number: shiprocketResult.awbNumber || null,
            courier_name: shiprocketResult.courierName || null,
            shipping_status: 'PROCESSING',
          })
          .eq('id', order.id);

        console.log(`✅ COD Shiprocket order created for ${formattedOrderId}`);
      }
    } catch (shipErr) {
      console.error('❌ COD Shiprocket error:', shipErr.message);
    }

    // --- Return success to frontend ---
    res.json({
      success: true,
      formattedOrderId,
      amount: finalTotal * 100, // In paise for consistency
      dbOrderId: order.id,
    });

  } catch (error) {
    console.error('Create COD order error:', error);
    res.status(500).json({ error: 'SERVER_ERROR: Could not create COD order' });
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
        const formattedOrderId = formatOrderId(orderData.order_number || 0);
        sendOrderConfirmationEmail({
          email: orderData.shipping_email,
          name: orderData.shipping_name,
          orderId: formattedOrderId,
          items: orderData.order_items,
          totalAmount: orderData.total_amount,
          shippingAddress: orderData.shipping_address,
          pincode: orderData.shipping_pincode,
        });
      }
    } catch (emailErr) {
      console.error('Email trigger error:', emailErr.message);
    }

    // --- Create Shiprocket shipment (non-blocking) ---
    try {
      const { data: orderForShipping } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .eq('id', dbOrderId)
        .single();

      if (orderForShipping) {
        const formattedId = formatOrderId(orderForShipping.order_number || 0);
        const packageDims = getPackageDimensions(orderForShipping.order_items || []);

        console.log(`🚚 Creating Shiprocket order for ${formattedId}...`);
        console.log(`   City: ${orderForShipping.shipping_city}, State: ${orderForShipping.shipping_state}, PIN: ${orderForShipping.shipping_pincode}`);

        const shiprocketResult = await createShiprocketOrder({
          orderId: formattedId,
          orderDate: orderForShipping.created_at || new Date().toISOString(),
          customerName: orderForShipping.shipping_name,
          customerEmail: orderForShipping.shipping_email,
          customerPhone: orderForShipping.shipping_phone,
          shippingAddress: orderForShipping.shipping_address,
          shippingCity: orderForShipping.shipping_city,
          shippingState: orderForShipping.shipping_state,
          shippingPincode: orderForShipping.shipping_pincode,
          items: orderForShipping.order_items,
          totalAmount: orderForShipping.total_amount,
          packageDimensions: packageDims,
        });

        // Only save to DB if we got valid data back
        if (shiprocketResult && shiprocketResult.shiprocketOrderId) {
          const { error: updateErr } = await supabase
            .from('orders')
            .update({
              shiprocket_order_id: String(shiprocketResult.shiprocketOrderId),
              shipment_id: shiprocketResult.shipmentId ? String(shiprocketResult.shipmentId) : null,
              awb_number: shiprocketResult.awbNumber || null,
              courier_name: shiprocketResult.courierName || null,
              shipping_status: 'PROCESSING',
            })
            .eq('id', dbOrderId);

          if (updateErr) {
            console.error('❌ Failed to save Shiprocket data to DB:', updateErr);
          } else {
            console.log(`✅ Shiprocket data saved to DB for order ${formattedId}`);
          }
        } else {
          console.error('❌ Shiprocket returned no valid order ID, skipping DB update');
        }
      }
    } catch (shipErr) {
      console.error('❌ Shiprocket order error:', shipErr.message);
      console.error('   Stack:', shipErr.stack);
      // Don't block payment success — shipping can be created manually later
    }

    // Get order_number for formatted ID
    const { data: paidOrder } = await supabase
      .from('orders')
      .select('order_number')
      .eq('id', dbOrderId)
      .single();

    res.json({ success: true, message: 'PAYMENT_VERIFIED', formattedOrderId: formatOrderId(paidOrder?.order_number || 0) });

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
// ROUTE: GET /api/track/:orderNumber
// Tracks a shipment by order number
// ========================================
app.get('/api/track/:orderNumber', verifyFirebaseToken, async (req, res) => {
  try {
    const orderNumber = parseInt(req.params.orderNumber);

    const { data: order } = await supabase
      .from('orders')
      .select('shiprocket_order_id, awb_number, courier_name, shipping_status')
      .eq('order_number', orderNumber)
      .eq('user_id', req.user.uid)
      .single();

    if (!order) {
      return res.status(404).json({ error: 'ORDER_NOT_FOUND' });
    }

    if (!order.shiprocket_order_id) {
      return res.json({ status: order.shipping_status || 'PROCESSING', tracking: null });
    }

    // Fetch live tracking from Shiprocket
    const trackingData = await trackShipment(order.shiprocket_order_id);

    res.json({
      status: order.shipping_status,
      awbNumber: order.awb_number,
      courierName: order.courier_name,
      tracking: trackingData,
    });

  } catch (error) {
    console.error('Track order error:', error);
    res.status(500).json({ error: 'SERVER_ERROR: Could not track order' });
  }
});

// ========================================
// ROUTE: POST & GET /api/shipping-webhook
// Receives automatic status updates from Shiprocket
// ========================================
app.get('/api/shipping-webhook', (req, res) => {
  res.status(200).send('Shiprocket Webhook Endpoint Active');
});

app.post('/api/shipping-webhook', async (req, res) => {
  try {
    const payload = req.body;
    console.log('🔔 Shiprocket Webhook Received:', JSON.stringify(payload, null, 2));

    // Shiprocket sends awb, current_status, order_id
    const shiprocketOrderId = payload.order_id;
    const currentStatus = payload.current_status;
    const awbNumber = payload.awb;

    // When you click "Save" in Shiprocket, they send a dummy test payload.
    // We MUST return 200 OK so they accept the URL.
    if (!shiprocketOrderId || !currentStatus) {
       console.log('Dummy/test webhook received, returning 200 OK');
       return res.status(200).json({ success: true, message: 'Endpoint verified' });
    }

    // Map Shiprocket Status to our UI Status
    let mappedStatus = 'PROCESSING';
    const s = currentStatus.toUpperCase();
    if (s.includes('DELIVERED')) mappedStatus = 'DELIVERED';
    else if (s.includes('CANCEL')) mappedStatus = 'CANCELLED';
    else if (s.includes('IN TRANSIT') || s.includes('OUT FOR DELIVERY')) mappedStatus = 'IN_TRANSIT';
    else if (s.includes('SHIPPED') || s.includes('PICKED UP')) mappedStatus = 'SHIPPED';

    const updateData = { shipping_status: mappedStatus };
    if (awbNumber) {
        updateData.awb_number = awbNumber;
    }

    const { error } = await supabase
      .from('orders')
      .update(updateData)
      .eq('shiprocket_order_id', String(shiprocketOrderId));

    if (error) {
       console.error('❌ Webhook DB Update Error:', error);
       return res.status(500).json({ error: 'DB_ERROR' });
    }

    console.log(`✅ Order ${shiprocketOrderId} mapped status updated to ${mappedStatus} (Original: ${currentStatus})`);
    res.status(200).json({ success: true });

  } catch (error) {
    console.error('Webhook Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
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
