const express = require('express');
const PRODUCTS = require('./products');

module.exports = function registerCheckout(app, options) {
  if (!/^rzp_test_[a-zA-Z0-9]+$/.test(process.env.RAZORPAY_KEY_ID || '') || !process.env.RAZORPAY_KEY_SECRET) {
    throw new Error('Only Razorpay test credentials are enabled.');
  }
  app.use(express.json({
    limit: '64kb',
    verify(req, res, buffer) {
      if (req.path === '/api/razorpay-webhook') req.rawBody = buffer;
    },
  }));
  const deps = {
    PRODUCTS,
    formatOrderId: id => 'YMC-' + String(id).padStart(5, '0'),
    // Never contact real couriers or mailboxes for test purchases.
    onConfirmed: async () => {},
    ...options,
  };
  app.get('/api/checkout-mode', (req, res) => res.json({ mode: 'test' }));
  require('./routes/createOrder')(app, deps);
  require('./routes/verifyPayment')(app, deps);
  require('./routes/orderHistory')(app, deps);
  require('./routes/shipping')(app, deps);
};
