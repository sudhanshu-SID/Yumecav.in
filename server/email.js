const nodemailer = require('nodemailer');

// Create transporter using Gmail SMTP (or any SMTP)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS, // Use Gmail App Password (not your regular password)
  },
});

/**
 * Send order confirmation email to the customer
 */
async function sendOrderConfirmationEmail({ email, name, orderId, items, totalAmount, shippingAddress, pincode }) {
  const itemRows = items.map(item => `
    <tr>
      <td style="padding: 12px 16px; border-bottom: 1px solid #2a2a2a; color: #d4d4d4; font-size: 13px;">${item.product_name}</td>
      <td style="padding: 12px 16px; border-bottom: 1px solid #2a2a2a; color: #a3a3a3; text-align: center; font-size: 13px;">${item.quantity}</td>
      <td style="padding: 12px 16px; border-bottom: 1px solid #2a2a2a; color: #a855f7; text-align: right; font-weight: bold; font-size: 13px;">₹${(item.price * item.quantity).toLocaleString('en-IN')}</td>
    </tr>
  `).join('');

  const html = `
  <!DOCTYPE html>
  <html>
  <head><meta charset="UTF-8"></head>
  <body style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
    <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
      
      <!-- Header -->
      <div style="text-align: center; padding: 32px 0; border-bottom: 1px solid #1a1a1a;">
        <h1 style="margin: 0; font-size: 24px; font-weight: 900; letter-spacing: 4px; color: #ffffff;">
          YUME<span style="color: #a855f7;">CAV</span>
        </h1>
      </div>

      <!-- Confirmation -->
      <div style="text-align: center; padding: 40px 0;">
        <div style="display: inline-block; background: linear-gradient(135deg, #22c55e 0%, #10b981 100%); width: 56px; height: 56px; border-radius: 50%; line-height: 56px; font-size: 28px; margin-bottom: 16px;">✓</div>
        <h2 style="color: #ffffff; font-size: 28px; font-weight: 900; margin: 0 0 8px 0; letter-spacing: -1px;">Order Confirmed!</h2>
        <p style="color: #737373; font-size: 14px; margin: 0;">Thank you for your order, ${name}.</p>
      </div>

      <!-- Order ID -->
      <div style="background-color: #141414; border: 1px solid #262626; border-radius: 12px; padding: 16px 20px; margin-bottom: 24px;">
        <span style="color: #737373; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Order ID</span>
        <p style="color: #d4d4d4; font-size: 14px; font-family: monospace; margin: 4px 0 0 0;">${orderId}</p>
      </div>

      <!-- Items Table -->
      <div style="background-color: #141414; border: 1px solid #262626; border-radius: 12px; overflow: hidden; margin-bottom: 24px;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: #1a1a1a;">
              <th style="padding: 12px 16px; text-align: left; color: #737373; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Item</th>
              <th style="padding: 12px 16px; text-align: center; color: #737373; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Qty</th>
              <th style="padding: 12px 16px; text-align: right; color: #737373; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemRows}
          </tbody>
        </table>
        <div style="padding: 16px 16px; border-top: 2px solid #a855f7; display: flex; justify-content: space-between;">
          <table style="width: 100%;"><tr>
            <td style="color: #ffffff; font-size: 14px; font-weight: 900; text-transform: uppercase; letter-spacing: 2px;">Total</td>
            <td style="color: #a855f7; font-size: 20px; font-weight: 900; text-align: right; letter-spacing: -1px;">₹${totalAmount.toLocaleString('en-IN')}</td>
          </tr></table>
        </div>
      </div>

      <!-- Shipping -->
      <div style="background-color: #141414; border: 1px solid #262626; border-radius: 12px; padding: 16px 20px; margin-bottom: 32px;">
        <span style="color: #737373; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; font-weight: 700;">Shipping To</span>
        <p style="color: #d4d4d4; font-size: 13px; margin: 8px 0 0 0; line-height: 1.6;">${name}<br>${shippingAddress}<br>PIN: ${pincode}</p>
      </div>

      <!-- Footer -->
      <div style="text-align: center; padding: 24px 0; border-top: 1px solid #1a1a1a;">
        <p style="color: #525252; font-size: 11px; margin: 0 0 4px 0;">© ${new Date().getFullYear()} YUMECAV. "DEFAULT IS DEATH."</p>
        <p style="color: #404040; font-size: 10px; margin: 0;">This is an automated confirmation email. Do not reply.</p>
      </div>
    </div>
  </body>
  </html>
  `;

  const mailOptions = {
    from: `"YUMECAV" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `Order Confirmed — ${orderId} | YUMECAV`,
    html,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✉️  Confirmation email sent to ${email}`);
  } catch (error) {
    console.error('Email send error:', error.message);
    // Don't throw — email failure shouldn't block payment success
  }
}

module.exports = { sendOrderConfirmationEmail };
