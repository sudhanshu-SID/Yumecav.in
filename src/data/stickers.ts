import type { Product } from '../shared/types';

/**
 * PRODUCT DATA MANAGEMENT GUIDE
 * ----------------------------
 * To add a new product:
 * 1. Go to the appropriate array (STICKERS or POSTERS).
 * 2. Copy the template below.
 * 3. Update the fields.
 * 4. ImageBefore: Plain version.
 * 5. ImageAfter: Elevated/Modified version.
 * * TEMPLATE:
 * {
 * id: 999,
 * name: "Product Name",
 * description: "Detailed description here.",
 * price: "20.00",
 * vibeScore: 9.5,
 * imageBefore: "URL_TO_PLAIN_IMAGE",
 * imageAfter: "URL_TO_COOL_IMAGE",
 * tags: ["Tag1", "Tag2"],
 * category: 'Cyberpunk', // Or 'Anime', 'Minimalist', etc.
 * type: 'Sticker' // Or 'Poster-Single', 'Poster-Split'
 * }
 */

export const STICKERS: Product[] = [
  {
    id: 1,
    name: "Cyber-Deck Overlay",
    description: "Matte-finish full chassis skin for MacBook Pro. Features Japanese cyberpunk typography.",
    price: "19.00",
    vibeScore: 9.8,
    imageBefore: "simple laptop.png",
    imageAfter: "/stickkers.webp",
    tags: ["Waterproof", "3M Vinyl"],
    category: 'Cyberpunk',
    type: 'Sticker'
  },
  {
    id: 2,
    name: "Akira Bike Frame Kit",
    description: "Reflective decals for urban cycling. High visibility at night, stealth matte black during day.",
    price: "19.00",
    vibeScore: 9.5,
    imageBefore: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=2070&auto=format&fit=crop",
    imageAfter: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=1974&auto=format&fit=crop",
    tags: ["Reflective", "Weather Sealed"],
    category: 'Anime',
    type: 'Sticker'
  },
  {
    id: 3,
    name: "Holo-Glitch Sticker Pack",
    description: "A pack of 10 holographic glitch-art stickers. Perfect for water bottles, hard cases, and helmets.",
    price: "19.00",
    vibeScore: 9.9,
    imageBefore: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1964&auto=format&fit=crop",
    imageAfter: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?q=80&w=2070&auto=format&fit=crop",
    tags: ["UV Resistant", "Holographic"],
    category: 'Cyberpunk',
    type: 'Sticker'
  },
  {
    id: 4,
    name: "Retro-Future Console Skin",
    description: "Turn your PS5 or Xbox into a 1980s piece of brutalist hardware. Textured concrete feel.",
    price: "19.00",
    vibeScore: 8.9,
    imageBefore: "https://images.unsplash.com/photo-1593305841991-05c29736ce37?q=80&w=1974&auto=format&fit=crop",
    imageAfter: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=2070&auto=format&fit=crop",
    tags: ["Textured", "Precision Cut"],
    category: 'Retro',
    type: 'Sticker'
  },
  {
    id: 5,
    name: "Mecha-Unit 01 Decal",
    description: "High-gloss oversized decal for PC towers. Inspired by Evangelion aesthetics.",
    price: "19.00",
    vibeScore: 9.2,
    imageBefore: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=2070&auto=format&fit=crop",
    imageAfter: "https://images.unsplash.com/photo-1612287232817-60286063faf4?q=80&w=2070&auto=format&fit=crop",
    tags: ["Gloss", "Oversized"],
    category: 'Anime',
    type: 'Sticker'
  },
  {
    id: 6,
    name: "Anti-Surveillance Camera Cover",
    description: "Pack of 5 webcam covers with minimalist warning icons.",
    price: "19.00",
    vibeScore: 8.5,
    imageBefore: "https://images.unsplash.com/photo-1504384308090-c54be3855833?q=80&w=2070&auto=format&fit=crop",
    imageAfter: "https://images.unsplash.com/photo-1563206767-5b1d97299337?q=80&w=2070&auto=format&fit=crop",
    tags: ["Functional", "Privacy"],
    category: 'Minimalist',
    type: 'Sticker'
  },
  { id: 7, name: "Neon Katakana", description: "Fluorescent pink text.", price: "19.00", vibeScore: 9.0, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2070&auto=format&fit=crop", tags: ["Neon"], category: 'Cyberpunk', type: 'Sticker' },

  { id: 8, name: "Bio-Hazard Seal", description: "Industrial warning tape style.", price: "19.00", vibeScore: 8.7, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?q=80&w=2070&auto=format&fit=crop", tags: ["Industrial"], category: 'Minimalist', type: 'Sticker' },

  { id: 9, name: "Kanji Drift", description: "Aerodynamic vinyl for cars.", price: "19.00", vibeScore: 9.6, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1603584173870-7f42955a969e?q=80&w=2069&auto=format&fit=crop", tags: ["Vehicle"], category: 'Anime', type: 'Sticker' },

  { id: 10, name: "Ghost in Shell", description: "Semi-transparent data icons.", price: "19.00", vibeScore: 9.3, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop", tags: ["Clear"], category: 'Cyberpunk', type: 'Sticker' },

  { id: 11, name: "Zen Minimalist", description: "Clean geometric shapes.", price: "19.00", vibeScore: 8.2, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=2024&auto=format&fit=crop", tags: ["Matte"], category: 'Minimalist', type: 'Sticker' },

  { id: 12, name: "Void-Eye Sticker", description: "Eerie surveillance art.", price: "19.00", vibeScore: 9.1, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop", tags: ["Dark"], category: 'Abstract', type: 'Sticker' },

  { id: 13, name: "Cyborg Hand", description: "Anatomical tech illustration.", price: "19.00", vibeScore: 9.4, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=2070&auto=format&fit=crop", tags: ["Detailed"], category: 'Cyberpunk', type: 'Sticker' },

  { id: 14, name: "Circuit Path", description: "Gold foil wiring paths.", price: "19.00", vibeScore: 9.7, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop", tags: ["Gold Foil"], category: 'Tech', type: 'Sticker' },

  { id: 15, name: "Pixel Heart", description: "8-bit retro gaming icon.", price: "19.00", vibeScore: 8.4, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop", tags: ["Pixel"], category: 'Retro', type: 'Sticker' },

  { id: 16, name: "Oni Mask Red", description: "Traditional demonic protection.", price: "19.00", vibeScore: 9.5, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1590483734724-383b9f4a5ce2?q=80&w=2070&auto=format&fit=crop", tags: ["Traditional"], category: 'Anime', type: 'Sticker' },

  { id: 17, name: "Glitch Skull", description: "Digital decay skull art.", price: "19.00", vibeScore: 9.2, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop", tags: ["Holographic"], category: 'Abstract', type: 'Sticker' },

  { id: 18, name: "Zero One Code", description: "Binary rain texture kit.", price: "19.00", vibeScore: 8.8, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1510511459019-5dee99c43dbf?q=80&w=2070&auto=format&fit=crop", tags: ["Full Skin"], category: 'Tech', type: 'Sticker' },

  { id: 19, name: "Space-X Patch", description: "Minimalist orbital logistics.", price: "19.00", vibeScore: 8.9, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=2070&auto=format&fit=crop", tags: ["Matte"], category: 'Minimalist', type: 'Sticker' },

  { id: 20, name: "Synth-Grid", description: "80s neon perspective grid.", price: "19.00", vibeScore: 9.0, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop", tags: ["Neon"], category: 'Retro', type: 'Sticker' },

  { id: 21, name: "Data Corruption", description: "Jagged artifacts decal.", price: "19.00", vibeScore: 8.6, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop", tags: ["Textured"], category: 'Abstract', type: 'Sticker' },

  { id: 22, name: "Mecha Wing", description: "Flight-ready wing tip decals.", price: "19.00", vibeScore: 9.3, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1563770095-25f6f328a20d?q=80&w=2000&auto=format&fit=crop", tags: ["Large"], category: 'Anime', type: 'Sticker' },

  { id: 23, name: "Tokyo Map Line", description: "Subway line circuit art.", price: "19.00", vibeScore: 9.4, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1974&auto=format&fit=crop", tags: ["Detailed"], category: 'Cyberpunk', type: 'Sticker' },

  { id: 24, name: "Acid Rain Drop", description: "Bright yellow splash icons.", price: "19.00", vibeScore: 8.5, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2070&auto=format&fit=crop", tags: ["Vibrant"], category: 'Abstract', type: 'Sticker' },

  { id: 25, name: "Neural Link", description: "Bio-metric node connections.", price: "19.00", vibeScore: 9.1, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?q=80&w=2070&auto=format&fit=crop", tags: ["Minimalist"], category: 'Tech', type: 'Sticker' },

  { id: 26, name: "Sunset Horizon", description: "Retro gradient band.", price: "19.00", vibeScore: 8.8, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1614728853913-1e2203d9d303?q=80&w=2070&auto=format&fit=crop", tags: ["Gradient"], category: 'Retro', type: 'Sticker' },

  { id: 27, name: "Dragon Scale", description: "Textured iridescent finish.", price: "19.00", vibeScore: 9.8, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1550029402-226115b7c579?q=80&w=1965&auto=format&fit=crop", tags: ["Textured"], category: 'Anime', type: 'Sticker' },

  { id: 28, name: "Secure Terminal", description: "Encrypted icon set.", price: "19.00", vibeScore: 8.7, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop", tags: ["Matte"], category: 'Minimalist', type: 'Sticker' },

  { id: 29, name: "Phantom Protocol", description: "Stealth dark grey logos.", price: "19.00", vibeScore: 9.2, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?q=80&w=2070&auto=format&fit=crop", tags: ["Stealth"], category: 'Cyberpunk', type: 'Sticker' },

  { id: 30, name: "YUMECAV Core", description: "Official branding holographic.", price: "19.00", vibeScore: 10.0, imageBefore: "", imageAfter: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?q=80&w=2070&auto=format&fit=crop", tags: ["Official"], category: 'Cyberpunk', type: 'Sticker' }

];
