/**
 * Shiprocket API Integration
 * Handles authentication and order creation on Shiprocket.
 */

let shiprocketToken = null;
let tokenExpiry = null;

/**
 * Authenticate with Shiprocket API and get a token.
 * Token is cached and reused until it expires (10 days).
 */
async function getShiprocketToken() {
  // Return cached token if still valid
  if (shiprocketToken && tokenExpiry && Date.now() < tokenExpiry) {
    return shiprocketToken;
  }

  console.log('🔑 Attempting Shiprocket login with email:', process.env.SHIPROCKET_EMAIL);

  const response = await fetch('https://apiv2.shiprocket.in/v1/external/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: process.env.SHIPROCKET_EMAIL,
      password: process.env.SHIPROCKET_PASSWORD,
    }),
  });

  const data = await response.json();

  if (!response.ok || !data.token) {
    console.error('❌ Shiprocket auth failed. Status:', response.status);
    console.error('❌ Shiprocket auth response:', JSON.stringify(data, null, 2));
    throw new Error('SHIPROCKET_AUTH_FAILED');
  }

  shiprocketToken = data.token;
  // Shiprocket tokens are valid for 10 days, refresh after 9
  tokenExpiry = Date.now() + (9 * 24 * 60 * 60 * 1000);

  console.log('🚚 Shiprocket token obtained successfully');
  return shiprocketToken;
}

/**
 * Create an order on Shiprocket after payment is verified.
 */
async function createShiprocketOrder({
  orderId,
  orderDate,
  customerName,
  customerEmail,
  customerPhone,
  shippingAddress,
  shippingCity,
  shippingState,
  shippingPincode,
  items,
  totalAmount,
  packageDimensions,
  paymentMethod = 'Prepaid',
}) {
  const token = await getShiprocketToken();

  // Build order items for Shiprocket
  const orderItems = items.map(item => ({
    name: item.product_name,
    sku: `PROD-${item.product_id}`,
    units: item.quantity,
    selling_price: item.price.toString(),
    discount: '0',
    tax: '0',
    hsn: '',
  }));

  const orderPayload = {
    order_id: orderId,
    order_date: new Date(orderDate).toISOString().split('T')[0],
    pickup_location: process.env.SHIPROCKET_PICKUP_LOCATION || 'Primary',
    billing_customer_name: customerName,
    billing_last_name: '',
    billing_address: shippingAddress,
    billing_city: shippingCity || '',
    billing_pincode: shippingPincode,
    billing_state: shippingState || '',
    billing_country: 'India',
    billing_email: customerEmail,
    billing_phone: customerPhone,
    shipping_is_billing: true,
    order_items: orderItems,
    payment_method: paymentMethod, // 'Prepaid' or 'COD'
    sub_total: totalAmount,
    length: packageDimensions.length,
    breadth: packageDimensions.breadth,
    height: packageDimensions.height,
    weight: packageDimensions.weight,
  };

  console.log('📦 Sending Shiprocket order payload:', JSON.stringify(orderPayload, null, 2));

  const response = await fetch('https://apiv2.shiprocket.in/v1/external/orders/create/adhoc', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(orderPayload),
  });

  const data = await response.json();

  // Log FULL response for debugging
  console.log('📦 Shiprocket create order response status:', response.status);
  console.log('📦 Shiprocket create order response body:', JSON.stringify(data, null, 2));

  if (!response.ok) {
    console.error('❌ Shiprocket order creation failed:', JSON.stringify(data));
    throw new Error(`SHIPROCKET_ORDER_FAILED: ${data.message || JSON.stringify(data)}`);
  }

  // Validate we actually got the expected fields
  if (!data.order_id && !data.shiprocket_order_id) {
    console.error('❌ Shiprocket returned 200 but no order_id in response:', JSON.stringify(data));
    throw new Error(`SHIPROCKET_NO_ORDER_ID: Response did not contain order_id`);
  }

  const result = {
    shiprocketOrderId: String(data.order_id || data.shiprocket_order_id || ''),
    shipmentId: String(data.shipment_id || ''),
    awbNumber: data.awb_code || data.awb_number || null,
    courierName: data.courier_name || data.courier_company_name || null,
    status: data.status || 'NEW',
  };

  console.log(`🚚 Shiprocket order created successfully:`, JSON.stringify(result, null, 2));

  return result;
}

/**
 * Track a shipment by Shiprocket order ID.
 * 
 * IMPORTANT: Shiprocket returns tracking data nested under a dynamic key
 * like { "YMC-00001": { tracking_data: { ... } } }.
 * We normalize this into a flat, predictable structure for the frontend.
 */
async function trackShipment(shiprocketOrderId) {
  const token = await getShiprocketToken();

  const response = await fetch(
    `https://apiv2.shiprocket.in/v1/external/courier/track?order_id=${shiprocketOrderId}`,
    {
      headers: { 'Authorization': `Bearer ${token}` },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error('Shiprocket tracking failed:', data);
    return null;
  }

  // --- Normalize the response ---
  // Shiprocket nests tracking under a dynamic order ID key.
  // Extract the first value regardless of its key name.
  try {
    const keys = Object.keys(data);
    if (keys.length === 0) return null;

    const trackingRoot = data[keys[0]]; // e.g. data["YMC-00001"]
    const trackingData = trackingRoot?.tracking_data || null;

    if (!trackingData) return null;

    // Return a clean, predictable structure
    return {
      current_status: trackingData.shipment_status?.toString() || null,
      etd: trackingData.etd || null,
      activities: (trackingData.shipment_track_activities || []).map(a => ({
        status: a['sr-status'] || a.activity || '',
        location: a.location || '',
        date: a.date || '',
      })),
    };
  } catch (err) {
    console.error('Error normalizing Shiprocket tracking data:', err.message);
    return null;
  }
}

module.exports = { getShiprocketToken, createShiprocketOrder, trackShipment };
