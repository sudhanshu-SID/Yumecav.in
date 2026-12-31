let razorpayScript: Promise<boolean> | undefined;

export const loadRazorpay = (): Promise<boolean> => {
  if ('Razorpay' in window) return Promise.resolve(true);
  return razorpayScript ??= new Promise<boolean>((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => {
      script.remove();
      razorpayScript = undefined;
      resolve(false);
    };
    document.body.appendChild(script);
  });
};

export const formatPrice = (price: string | number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Number(price));
};

// Order processing is now handled by the backend server (server/server.js)
// See /api/create-order and /api/verify-payment endpoints

// Fix: Implement missing handleOrder utility used for manual inquiries/direct ordering
/**
 * Initiates a direct order inquiry via WhatsApp.
 * Used for specific items or general business inquiries (B2B).
 */
export const handleManualInquiry = (item?: string) => {
  const message = item 
    ? `Hey YUMECAV, I'm interested in: ${item}. Can I get more details or place an order?`
    : `Hey YUMECAV, I'd like to discuss a custom order or inquiry.`;
  
  // Business WhatsApp placeholder
  const phone = "917896409312"; 
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
};

// Alias for handleOrder to match component imports
export const handleOrder = handleManualInquiry;

