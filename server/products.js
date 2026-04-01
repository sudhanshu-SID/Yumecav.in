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

  // Posters (IDs 1001-1026) — All ₹79.00
  1001: { name: "Charles Leclerc Orange F1", price: 79.00, type: "Poster" },
  1002: { name: "Fallen Angel Blue", price: 79.00, type: "Poster" },
  1003: { name: "Ferrari 488 Gt3 Race Car", price: 79.00, type: "Poster" },
  1004: { name: "Interstellar Movie", price: 79.00, type: "Poster" },
  1005: { name: "Johnwick Man Myth Legend Stare", price: 79.00, type: "Poster" },
  1006: { name: "Johnwick Red Poster Gun Pointing", price: 79.00, type: "Poster" },
  1007: { name: "Joker Directed By Todd Phillips", price: 79.00, type: "Poster" },
  1008: { name: "Lewis Hamilton F1 Amg Petronas", price: 79.00, type: "Poster" },
  1009: { name: "Logan One Last Time", price: 79.00, type: "Poster" },
  1010: { name: "Men Are Brave Batman", price: 79.00, type: "Poster" },
  1011: { name: "Overthinking", price: 79.00, type: "Poster" },
  1012: { name: "Porsche Blue 911 Gt3rs", price: 79.00, type: "Poster" },
  1013: { name: "Radio Head", price: 79.00, type: "Poster" },
  1014: { name: "Retro Movie", price: 79.00, type: "Poster" },
  1015: { name: "River Rain", price: 79.00, type: "Poster" },
  1016: { name: "Rocky Glove", price: 79.00, type: "Poster" },
  1017: { name: "Superman Omnio", price: 79.00, type: "Poster" },
  1018: { name: "The Batman 2022", price: 79.00, type: "Poster" },
  1019: { name: "The Brutalist Adrian", price: 79.00, type: "Poster" },
  1020: { name: "The Brutalist Stairs", price: 79.00, type: "Poster" },
  1021: { name: "The Monster Anime", price: 79.00, type: "Poster" },
  1022: { name: "The Neighbourhood Movie", price: 79.00, type: "Poster" },
  1023: { name: "The Way Of The Warrior Bushido", price: 79.00, type: "Poster" },
  1024: { name: "The Wolf Of Wallstreet", price: 79.00, type: "Poster" },
  1025: { name: "Venom Jumping Black", price: 79.00, type: "Poster" },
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
