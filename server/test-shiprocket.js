require('dotenv').config();
const { createShiprocketOrder } = require('./shiprocket');

(async () => {
  try {
    console.log('Testing createShiprocketOrder...');
    const result = await createShiprocketOrder({
      orderId: 'YMC-99999',
      orderDate: new Date().toISOString(),
      customerName: 'Test User',
      customerEmail: 'test@example.com',
      customerPhone: '9876543210',
      shippingAddress: '123 Test Street, Test Area',
      shippingCity: 'New Delhi',
      shippingState: 'Delhi',
      shippingPincode: '110001',
      items: [{
        product_id: 1,
        product_name: "Cyber-Deck Overlay",
        quantity: 1,
        price: 19.00
      }],
      totalAmount: 19.00,
      packageDimensions: { weight: 0.05, length: 25, breadth: 20, height: 3 }
    });
    console.log('Success:', result);
  } catch (err) {
    console.log('--- ERROR OUTPUT ---');
    console.error('Failed:', err.message);
  }
})();
