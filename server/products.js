// Product Price Map — The Backend's source of truth for product prices.
// This prevents frontend price manipulation.
// Keep these IDs in sync with your frontend constants.ts

// --- Default Package Dimensions (update with exact values later) ---
// weight in kg, length/breadth/height in cm
const PACKAGE_DEFAULTS = {
  Sticker: { weight: 0.05, length: 25, breadth: 20, height: 3 },
  Poster:  { weight: 0.20, length: 45, breadth: 10, height: 10 },
};

const PRODUCTS = {
  // Stickers (IDs 1-30) — All ₹19.00
  1:  { name: "Cyber-Deck Overlay", price: 19.00, type: "Sticker" },
  2:  { name: "Akira Bike Frame Kit", price: 19.00, type: "Sticker" },
  3:  { name: "Holo-Glitch Sticker Pack", price: 19.00, type: "Sticker" },
  4:  { name: "Retro-Future Console Skin", price: 19.00, type: "Sticker" },
  5:  { name: "Mecha-Unit 01 Decal", price: 19.00, type: "Sticker" },
  6:  { name: "Anti-Surveillance Camera Cover", price: 19.00, type: "Sticker" },
  7:  { name: "Neon Katakana", price: 19.00, type: "Sticker" },
  8:  { name: "Bio-Hazard Seal", price: 19.00, type: "Sticker" },
  9:  { name: "Kanji Drift", price: 19.00, type: "Sticker" },
  10: { name: "Ghost in Shell", price: 19.00, type: "Sticker" },
  11: { name: "Zen Minimalist", price: 19.00, type: "Sticker" },
  12: { name: "Void-Eye Sticker", price: 19.00, type: "Sticker" },
  13: { name: "Cyborg Hand", price: 19.00, type: "Sticker" },
  14: { name: "Circuit Path", price: 19.00, type: "Sticker" },
  15: { name: "Pixel Heart", price: 19.00, type: "Sticker" },
  16: { name: "Oni Mask Red", price: 19.00, type: "Sticker" },
  17: { name: "Glitch Skull", price: 19.00, type: "Sticker" },
  18: { name: "Zero One Code", price: 19.00, type: "Sticker" },
  19: { name: "Space-X Patch", price: 19.00, type: "Sticker" },
  20: { name: "Synth-Grid", price: 19.00, type: "Sticker" },
  21: { name: "Data Corruption", price: 19.00, type: "Sticker" },
  22: { name: "Mecha Wing", price: 19.00, type: "Sticker" },
  23: { name: "Tokyo Map Line", price: 19.00, type: "Sticker" },
  24: { name: "Acid Rain Drop", price: 19.00, type: "Sticker" },
  25: { name: "Neural Link", price: 19.00, type: "Sticker" },
  26: { name: "Sunset Horizon", price: 19.00, type: "Sticker" },
  27: { name: "Dragon Scale", price: 19.00, type: "Sticker" },
  28: { name: "Secure Terminal", price: 19.00, type: "Sticker" },
  29: { name: "Phantom Protocol", price: 19.00, type: "Sticker" },
  30: { name: "YUMECAV Core", price: 19.00, type: "Sticker" },

  // Posters (IDs 1001-1005) — All ₹59.00
  1001: { name: "Lewis Hemilton", price: 59.00, type: "Poster" },
  1002: { name: "Wick", price: 59.00, type: "Poster" },
  1003: { name: "Charles", price: 59.00, type: "Poster" },
  1004: { name: "Men are brave", price: 59.00, type: "Poster" },
  1005: { name: "John wick", price: 59.00, type: "Poster" },
};

/**
 * Get package dimensions based on the heaviest product type in the order.
 * Posters take priority over stickers since they need bigger packaging.
 */
function getPackageDimensions(cartItems) {
  const hasPosters = cartItems.some(item => {
    const product = PRODUCTS[item.product_id || item.id];
    return product && product.type === 'Poster';
  });

  const base = hasPosters ? PACKAGE_DEFAULTS.Poster : PACKAGE_DEFAULTS.Sticker;

  // Add weight for all items
  let totalWeight = 0;
  for (const item of cartItems) {
    const product = PRODUCTS[item.product_id || item.id];
    if (product) {
      const type = product.type || 'Sticker';
      totalWeight += (PACKAGE_DEFAULTS[type]?.weight || 0.05) * (item.quantity || 1);
    }
  }

  return {
    weight: Math.max(0.05, parseFloat(totalWeight.toFixed(2))),
    length: base.length,
    breadth: base.breadth,
    height: base.height,
  };
}

module.exports = PRODUCTS;
module.exports.PRODUCTS = PRODUCTS;
module.exports.PACKAGE_DEFAULTS = PACKAGE_DEFAULTS;
module.exports.getPackageDimensions = getPackageDimensions;
