const { validatePaymentVerification, validateWebhookSignature } = require('razorpay/dist/utils/razorpay-utils');

module.exports = function registerVerifyPayment(app, deps) {
  const { verifyFirebaseToken, supabase, razorpay, formatOrderId, onConfirmed } = deps;

  // Both callbacks must win the same conditional update before any side effects.
  async function confirm(res, order, paymentId) {
    const success = () => res.json({ success: true, formattedOrderId: formatOrderId(order.order_number) });
    const conflict = () => res.status(409).json({ error: 'Payment not confirmed. Check My Orders.' });
    if (order.status === 'PAID' && order.razorpay_payment_id === paymentId) return success();
    if (order.status !== 'PENDING') return conflict();

    const payment = await razorpay.payments.fetch(paymentId);
    if (payment.id !== paymentId || payment.order_id !== order.razorpay_order_id ||
        payment.currency !== 'INR' || Number(payment.amount) !== Math.round(Number(order.total_amount) * 100) ||
        payment.status !== 'captured' || payment.captured !== true || Number(payment.amount_refunded || 0) !== 0) {
      return conflict();
    }
    const { data, error } = await supabase.from('orders').update({
      status: 'PAID', razorpay_payment_id: paymentId, paid_at: new Date().toISOString(),
    }).eq('id', order.id).eq('user_id', order.user_id).eq('is_test', true)
      .eq('razorpay_order_id', order.razorpay_order_id).eq('payment_method', 'prepaid')
      .eq('total_amount', order.total_amount).eq('status', 'PENDING').select('*').maybeSingle();
    if (error) throw error;
    if (data) {
      await onConfirmed(data, order.order_items);
      return success();
    }
    const current = await supabase.from('orders').select('status,razorpay_payment_id')
      .eq('id', order.id).eq('user_id', order.user_id).maybeSingle();
    if (current.error) throw current.error;
    return current.data?.status === 'PAID' && current.data.razorpay_payment_id === paymentId ? success() : conflict();
  }

  const lookup = () => supabase.from('orders').select('*, order_items(*)')
    .eq('payment_method', 'prepaid').eq('is_test', true);

  app.post('/api/verify-payment', verifyFirebaseToken, async (req, res) => {
    const { dbOrderId, razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = req.body || {};
    if (typeof dbOrderId !== 'string' || !/^[a-f0-9-]{36}$/i.test(dbOrderId) ||
        typeof paymentId !== 'string' || !/^pay_[A-Za-z0-9]+$/.test(paymentId) ||
        typeof orderId !== 'string' || !/^order_[A-Za-z0-9]+$/.test(orderId) ||
        typeof signature !== 'string' || !/^[a-f0-9]{64}$/.test(signature)) {
      return res.status(400).json({ error: 'Invalid payment details.' });
    }
    try {
      const { data, error } = await lookup().eq('id', dbOrderId).eq('user_id', req.user.uid).maybeSingle();
      if (error) throw error;
      if (!data || data.razorpay_order_id !== orderId || !validatePaymentVerification({
        order_id: data.razorpay_order_id, payment_id: paymentId,
      }, signature, process.env.RAZORPAY_KEY_SECRET)) return res.status(400).json({ error: 'Payment verification failed.' });
      await confirm(res, data, paymentId);
    } catch {
      res.status(503).json({ error: 'Payment confirmation unavailable. Check My Orders.' });
    }
  });

  app.post('/api/razorpay-webhook', async (req, res) => {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const signature = req.get('x-razorpay-signature');
    if (!secret) return res.sendStatus(503);
    if (!signature || !req.rawBody || !validateWebhookSignature(req.rawBody, signature, secret)) return res.sendStatus(401);
    if (req.body.event !== 'payment.captured') return res.sendStatus(204);
    const payment = req.body.payload?.payment?.entity;
    if (!payment?.order_id || !payment.id) return res.sendStatus(400);
    try {
      const { data, error } = await lookup().eq('razorpay_order_id', payment.order_id).maybeSingle();
      if (error) throw error;
      if (!data) return res.sendStatus(404);
      await confirm(res, data, payment.id);
    } catch {
      res.sendStatus(503);
    }
  });
};
