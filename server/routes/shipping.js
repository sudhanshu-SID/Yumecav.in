module.exports = function registerShipping(app, { verifyFirebaseToken, supabase, trackShipment }) {
  // ========================================
  // ROUTE: GET /api/track/:orderNumber
  // Tracks a shipment by order number
  // ========================================
  app.get('/api/track/:orderNumber', verifyFirebaseToken, async (req, res) => {
    try {
      const orderNumber = Number(req.params.orderNumber);
      if (!Number.isSafeInteger(orderNumber) || orderNumber < 1) return res.sendStatus(400);

      const { data: order, error } = await supabase
        .from('orders')
        .select('shiprocket_order_id, awb_number, courier_name, shipping_status')
        .eq('order_number', orderNumber)
        .eq('user_id', req.user.uid)
        .single();

      if (error) return res.sendStatus(503);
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
    const token = process.env.SHIPROCKET_WEBHOOK_TOKEN;
    if (!token) return res.sendStatus(503);
    if (req.get('x-api-key') !== token) return res.sendStatus(401);

    const { order_id, current_status, awb } = req.body || {};
    if (!order_id && !current_status) return res.sendStatus(200);
    if (!/^\d+$/.test(String(order_id)) || typeof current_status !== 'string') return res.sendStatus(400);
    // Never move an order backwards or change an already terminal state.
    const transitions = new Map([
      ['PICKED UP', ['SHIPPED', ['PROCESSING']]],
      ['SHIPPED', ['SHIPPED', ['PROCESSING']]],
      ['IN TRANSIT', ['IN_TRANSIT', ['PROCESSING', 'SHIPPED']]],
      ['OUT FOR DELIVERY', ['IN_TRANSIT', ['PROCESSING', 'SHIPPED']]],
      ['DELIVERED', ['DELIVERED', ['PROCESSING', 'SHIPPED', 'IN_TRANSIT']]],
      ['CANCELED', ['CANCELLED', ['PROCESSING', 'SHIPPED', 'IN_TRANSIT']]],
      ['CANCELLED', ['CANCELLED', ['PROCESSING', 'SHIPPED', 'IN_TRANSIT']]],
    ]);
    const transition = transitions.get(current_status.trim().toUpperCase());
    if (!transition) return res.sendStatus(204);
    const [shipping_status, allowed] = transition;
    const update = { shipping_status };
    if (awb && /^[a-z0-9-]{1,64}$/i.test(String(awb))) update.awb_number = String(awb);
    try {
      const { error } = await supabase.from('orders').update(update)
        .eq('shiprocket_order_id', String(order_id)).in('shipping_status', allowed);
      res.sendStatus(error ? 503 : 200);
    } catch {
      res.sendStatus(503);
    }
  });
};
