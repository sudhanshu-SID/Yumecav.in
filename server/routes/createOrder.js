const { createHash } = require('node:crypto');

const UUID = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;

function validateCheckout(body, products, method) {
  const { cartItems, shippingDetails } = body || {};
  if (!Array.isArray(cartItems) || !cartItems.length || cartItems.length > 200) return { error: 'Invalid cart.' };
  const seen = new Set();
  const items = [];
  let total = 0;
  for (const item of cartItems) {
    const { id, quantity } = item || {};
    if (!Number.isSafeInteger(id) || !Object.hasOwn(products, id) || seen.has(id) ||
        !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 1000) {
      return { error: 'Check your products and quantities.' };
    }
    seen.add(id);
    const { price, name } = products[id];
    total += price * quantity;
    items.push({ product_id: id, product_name: name, quantity, price });
  }
  if (total < 99) return { error: 'Minimum order is ₹99.' };

  const address = {};
  for (const field of ['name', 'email', 'phone', 'address', 'city', 'state', 'pincode']) {
    const value = shippingDetails?.[field];
    if (typeof value !== 'string' || !value.trim() || value.length > (field === 'address' ? 500 : 254)
        || /[<>\0]/.test(value)) return { error: 'Check shipping field: ' + field };
    address['shipping_' + field] = value.trim();
  }
  address.shipping_phone = address.shipping_phone.replace(/[\s()-]/g, '').replace(/^\+91/, '');
  if (!/^[6-9]\d{9}$/.test(address.shipping_phone) || !/^[1-9]\d{5}$/.test(address.shipping_pincode)
      || !/^[^@\s,;]+@[^@\s,;]+\.[^@\s,;]+$/.test(address.shipping_email)) {
    return { error: 'Enter a valid email, Indian mobile number and six-digit PIN.' };
  }
  const amount = total + (total < 399 ? 69 : 0) + (method === 'cod' ? Math.round(total * 0.15) : 0);
  return { items, address, amount };
}

module.exports = function registerCheckout(app, deps) {
  const { verifyFirebaseToken, PRODUCTS, supabase, razorpay, formatOrderId, onConfirmed } = deps;
  for (const method of ['prepaid', 'cod']) {
    const cod = method === 'cod';
    app.post(cod ? '/api/create-cod-order' : '/api/create-order', verifyFirebaseToken, async (req, res) => {
      const checkoutId = req.get('Idempotency-Key');
      if (!UUID.test(checkoutId)) return res.status(400).json({ error: 'Missing checkout ID. Refresh and retry.' });
      const cart = validateCheckout(req.body, PRODUCTS, method);
      if (cart.error) return res.status(400).json({ error: cart.error });
      const hash = createHash('sha256').update(JSON.stringify([method, cart])).digest('hex');
      const uid = req.user.uid;
      try {
        const prior = await supabase.from('orders').select('*')
          .eq('user_id', uid).eq('checkout_id', checkoutId).maybeSingle();
        if (prior.error) throw prior.error;
        let order = prior.data;
        if (!order) {
          const gateway = cod ? null : await razorpay.orders.create({
            amount: cart.amount * 100, currency: 'INR', receipt: checkoutId,
          });
          if (!cod && !gateway?.id) throw new Error('Gateway order unavailable');
          const { data, error } = await supabase.rpc('create_checkout', {
            p_order: {
              ...cart.address, user_id: uid, checkout_id: checkoutId, checkout_hash: hash,
              total_amount: cart.amount, payment_method: method, razorpay_order_id: gateway?.id,
            },
            p_items: cart.items,
          });
          if (error) throw error;
          order = data.order;
          if (cod && data.created) await onConfirmed(order, cart.items);
        }
        if (order.checkout_hash !== hash || !order.is_test) {
          return res.status(409).json({ error: 'Checkout changed. Check My Orders before retrying.' });
        }
        const result = { dbOrderId: order.id, amount: Number(order.total_amount) * 100 };
        if (cod) return res.json({ ...result, success: true, formattedOrderId: formatOrderId(order.order_number) });
        if (order.status !== 'PENDING') return res.status(409).json({ error: 'Check My Orders for this payment.' });
        res.json({ ...result, orderId: order.razorpay_order_id, currency: 'INR', keyId: process.env.RAZORPAY_KEY_ID });
      } catch {
        res.status(503).json({ error: 'Checkout unavailable. Check My Orders before retrying.' });
      }
    });
  }
};
