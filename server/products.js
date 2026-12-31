// Product Price Map — The Backend's source of truth for product prices.
// This prevents frontend price manipulation.
// Keep these IDs in sync with src/data/stickers.ts and src/data/posters.ts

// --- Default Package Dimensions (update with exact values later) ---
// weight in kg, length/breadth/height in cm
const PACKAGE_DEFAULTS = {
  Sticker: { weight: 0.05, length: 25, breadth: 20, height: 3 },
  Poster:  { weight: 0.20, length: 45, breadth: 10, height: 10 },
};

const PRODUCTS = {
  1: { name: "Cyber-Deck Overlay", price: 19, type: "Sticker" },
  2: { name: "Akira Bike Frame Kit", price: 19, type: "Sticker" },
  3: { name: "Holo-Glitch Sticker Pack", price: 19, type: "Sticker" },
  4: { name: "Retro-Future Console Skin", price: 19, type: "Sticker" },
  5: { name: "Mecha-Unit 01 Decal", price: 19, type: "Sticker" },
  6: { name: "Anti-Surveillance Camera Cover", price: 19, type: "Sticker" },
  7: { name: "Neon Katakana", price: 19, type: "Sticker" },
  8: { name: "Bio-Hazard Seal", price: 19, type: "Sticker" },
  9: { name: "Kanji Drift", price: 19, type: "Sticker" },
  10: { name: "Ghost in Shell", price: 19, type: "Sticker" },
  11: { name: "Zen Minimalist", price: 19, type: "Sticker" },
  12: { name: "Void-Eye Sticker", price: 19, type: "Sticker" },
  13: { name: "Cyborg Hand", price: 19, type: "Sticker" },
  14: { name: "Circuit Path", price: 19, type: "Sticker" },
  15: { name: "Pixel Heart", price: 19, type: "Sticker" },
  16: { name: "Oni Mask Red", price: 19, type: "Sticker" },
  17: { name: "Glitch Skull", price: 19, type: "Sticker" },
  18: { name: "Zero One Code", price: 19, type: "Sticker" },
  19: { name: "Space-X Patch", price: 19, type: "Sticker" },
  20: { name: "Synth-Grid", price: 19, type: "Sticker" },
  21: { name: "Data Corruption", price: 19, type: "Sticker" },
  22: { name: "Mecha Wing", price: 19, type: "Sticker" },
  23: { name: "Tokyo Map Line", price: 19, type: "Sticker" },
  24: { name: "Acid Rain Drop", price: 19, type: "Sticker" },
  25: { name: "Neural Link", price: 19, type: "Sticker" },
  26: { name: "Sunset Horizon", price: 19, type: "Sticker" },
  27: { name: "Dragon Scale", price: 19, type: "Sticker" },
  28: { name: "Secure Terminal", price: 19, type: "Sticker" },
  29: { name: "Phantom Protocol", price: 19, type: "Sticker" },
  30: { name: "YUMECAV Core", price: 19, type: "Sticker" },
  1001: { name: "Charles Leclerc Orange F1", price: 79, type: "Poster" },
  1002: { name: "Fallen Angel Blue", price: 79, type: "Poster" },
  1003: { name: "Ferrari 488 Gt3 Race Car", price: 79, type: "Poster" },
  1004: { name: "Interstellar Movie", price: 79, type: "Poster" },
  1005: { name: "Johnwick Man Myth Legend Stare", price: 79, type: "Poster" },
  1006: { name: "Johnwick Red Poster Gun Pointing", price: 79, type: "Poster" },
  1007: { name: "Joker Directed By Todd Phillips", price: 79, type: "Poster" },
  1008: { name: "Lewis Hamilton F1 Amg Petronas", price: 79, type: "Poster" },
  1009: { name: "Logan One Last Time", price: 79, type: "Poster" },
  1010: { name: "Men Are Brave Batman", price: 79, type: "Poster" },
  1011: { name: "Overthinking", price: 79, type: "Poster" },
  1012: { name: "Porsche Blue 911 Gt3rs", price: 79, type: "Poster" },
  1013: { name: "Radio Head", price: 79, type: "Poster" },
  1014: { name: "Retro Movie", price: 79, type: "Poster" },
  1015: { name: "River Rain", price: 79, type: "Poster" },
  1016: { name: "Rocky Glove", price: 79, type: "Poster" },
  1017: { name: "Superman Omnio", price: 79, type: "Poster" },
  1018: { name: "The Batman 2022", price: 79, type: "Poster" },
  1019: { name: "The Brutalist Adrian", price: 79, type: "Poster" },
  1020: { name: "The Brutalist Stairs", price: 79, type: "Poster" },
  1021: { name: "The Monster Anime", price: 79, type: "Poster" },
  1022: { name: "The Neighbourhood Movie", price: 79, type: "Poster" },
  1023: { name: "The Way Of The Warrior Bushido", price: 79, type: "Poster" },
  1024: { name: "The Wolf Of Wallstreet", price: 79, type: "Poster" },
  1025: { name: "Venom Jumping Black", price: 79, type: "Poster" },
  1026: { name: "Badlwin Iv Poster", price: 79, type: "Poster" },
  1027: { name: "Behind Toji Poster Jk", price: 79, type: "Poster" },
  1028: { name: "Berserk Red And Black Bestseller Poster", price: 79, type: "Poster" },
  1029: { name: "Billie Elish Songs Posters", price: 79, type: "Poster" },
  1030: { name: "Breaking Bad Movie Mc Poster", price: 79, type: "Poster" },
  1031: { name: "Charlie Chaplin What Art Poster", price: 79, type: "Poster" },
  1032: { name: "Deadpool Design Flag Poster", price: 79, type: "Poster" },
  1033: { name: "Deadpool Red And White Poster", price: 79, type: "Poster" },
  1034: { name: "Death Note Light And Misa Poster", price: 79, type: "Poster" },
  1035: { name: "Demon Mode Astaa From Black Clover Poster", price: 79, type: "Poster" },
  1036: { name: "Demon Slayer Red Poster Of Tanjiro", price: 79, type: "Poster" },
  1037: { name: "Dhoni Finishes Off In Style Poster", price: 79, type: "Poster" },
  1038: { name: "Doctor Doom Marvel Green Poster", price: 79, type: "Poster" },
  1039: { name: "Dont Quit F1 Poster", price: 79, type: "Poster" },
  1040: { name: "Emimen Reborn Poster Magazine", price: 79, type: "Poster" },
  1041: { name: "Ferrari Red And Black Design Poster", price: 79, type: "Poster" },
  1042: { name: "For Mustant Legendary", price: 79, type: "Poster" },
  1043: { name: "For Website Design (90)", price: 79, type: "Poster" },
  1044: { name: "Ford Mustang Shelby Blue Poster", price: 79, type: "Poster" },
  1045: { name: "Ford Vs Ferrari Movie Poster", price: 79, type: "Poster" },
  1046: { name: "Frieren Poster Black And White", price: 79, type: "Poster" },
  1047: { name: "Frieren Poster White", price: 79, type: "Poster" },
  1048: { name: "Gt3 911 Red White", price: 79, type: "Poster" },
  1049: { name: "Gyomei Himejima Poster Demon Slayer", price: 79, type: "Poster" },
  1050: { name: "Hamilton 44 F1 Driver Poster", price: 79, type: "Poster" },
  1051: { name: "Hamilton Ferrari Sf 29 Poster", price: 79, type: "Poster" },
  1052: { name: "Hellfire Cllub From Strange Things Poster", price: 79, type: "Poster" },
  1053: { name: "Interstellar Movie 2", price: 79, type: "Poster" },
  1054: { name: "Iron Man Collage Red Poster", price: 79, type: "Poster" },
  1055: { name: "Iron Man Red Shiny Poster", price: 79, type: "Poster" },
  1056: { name: "Its My Soul Brook Onepiece", price: 79, type: "Poster" },
  1057: { name: "Kimi Raikkonen F1 Driver Poster", price: 79, type: "Poster" },
  1058: { name: "King Of Curses Sukuna Poster Jjk", price: 79, type: "Poster" },
  1059: { name: "Kobe Bryant 24 Yellow Poster", price: 79, type: "Poster" },
  1060: { name: "Kungfu Panda Meditating Poster", price: 79, type: "Poster" },
  1061: { name: "Lando Morris Poster Orange", price: 79, type: "Poster" },
  1062: { name: "Lionel Messi Football Red Poster", price: 79, type: "Poster" },
  1063: { name: "Loki Poster Green And Yellow", price: 79, type: "Poster" },
  1064: { name: "Loki Poster Smiling White", price: 79, type: "Poster" },
  1065: { name: "Luffy Mugiwara Bestseller Poster", price: 79, type: "Poster" },
  1066: { name: "Messie 10 Goat Poster Blue Red And White", price: 79, type: "Poster" },
  1067: { name: "Messie With Football Poster", price: 79, type: "Poster" },
  1068: { name: "Michael Jackson Dangerous Poster", price: 79, type: "Poster" },
  1069: { name: "Mike Tyson Boxing Poster", price: 79, type: "Poster" },
  1070: { name: "Mohammed Ali Boxing Red", price: 79, type: "Poster" },
  1071: { name: "Neymar Jr Poster Blue And Black", price: 79, type: "Poster" },
  1072: { name: "Nirvana Poster Band Grey And Yellow", price: 79, type: "Poster" },
  1073: { name: "Nothing Is Impossing Ronaldo Poster", price: 79, type: "Poster" },
  1074: { name: "Obito Poster", price: 79, type: "Poster" },
  1075: { name: "One Piece Manga Poster", price: 79, type: "Poster" },
  1076: { name: "Onepiece Luffy Manga Poster", price: 79, type: "Poster" },
  1077: { name: "Porsche 911 Poster Blue And Redefined", price: 79, type: "Poster" },
  1078: { name: "Redbull At Pitstop Poster", price: 79, type: "Poster" },
  1079: { name: "Ronaldo Cr7 Red Poster", price: 79, type: "Poster" },
  1080: { name: "Ronaldo Poster", price: 79, type: "Poster" },
  1081: { name: "Sakamoto Days Anime Whole Crew Poster", price: 79, type: "Poster" },
  1082: { name: "Sakamoto Days Only Sakamoto Poster", price: 79, type: "Poster" },
  1083: { name: "Shelby Red Poster", price: 79, type: "Poster" },
  1084: { name: "Spiderman Great Power Great Responsibilty Poster", price: 79, type: "Poster" },
  1085: { name: "Spiderman Red Poster", price: 79, type: "Poster" },
  1086: { name: "Spiderman Turning Otherside", price: 79, type: "Poster" },
  1087: { name: "Spy X Family Poster", price: 79, type: "Poster" },
  1088: { name: "Sza Sos Poster", price: 79, type: "Poster" },
  1089: { name: "Tengen Poster From Demon Slayer", price: 79, type: "Poster" },
  1090: { name: "The Beatls Black Poster", price: 79, type: "Poster" },
  1091: { name: "The Boys Poster Middle Finger", price: 79, type: "Poster" },
  1092: { name: "The Dark Knight Joker And Batman Poster", price: 79, type: "Poster" },
  1093: { name: "The Dark Knight Movie Poster", price: 79, type: "Poster" },
  1094: { name: "The Fearless Emperor Shivaji", price: 79, type: "Poster" },
  1095: { name: "The Godfather Movie Poster", price: 79, type: "Poster" },
  1096: { name: "The Wolf Of Wallstreet Showing Dollar Poster", price: 79, type: "Poster" },
  1097: { name: "Tokyo National Museum", price: 79, type: "Poster" },
  1098: { name: "Uzumaki Naruto Orange Poster", price: 79, type: "Poster" },
  1099: { name: "Vagabond 18-04", price: 79, type: "Poster" },
  1100: { name: "Vinland Saga Thorfinn Poster", price: 79, type: "Poster" },
  1101: { name: "Virat Kohli Believe Poster", price: 79, type: "Poster" },
  1102: { name: "Virat Kohli Holdin Cup Poster", price: 79, type: "Poster" },
  1103: { name: "What If It Work Out Poster", price: 79, type: "Poster" },
  1104: { name: "What If You Fly", price: 79, type: "Poster" },
  1105: { name: "Why So Serious Joker Poster", price: 79, type: "Poster" },
  1106: { name: "Work Hard Dream Big Ronaldo Poster", price: 79, type: "Poster" },
  1107: { name: "You Have No Enemies Poster Vinlandsaga", price: 79, type: "Poster" },
  1108: { name: "Your Name The Movie Poster", price: 79, type: "Poster" },
  1109: { name: "Yujji Itadori Poster From Jjk", price: 79, type: "Poster" },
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
