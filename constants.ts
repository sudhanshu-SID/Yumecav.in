import { Product, LookbookItem, FAQItem, UGCPost, ShowcaseImage } from './types';

export const NOISE_SVG_DATA_URI = `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E`;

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
    imageAfter: "stickkers.png", 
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

export const POSTERS: Product[] = [
  { id: 1001, name: "Charles Leclerc Orange F1", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/CHARLES LECLERC ORANGE F1 A4 (1).png", imageAfter: "/posters/CHARLES LECLERC ORANGE F1 A4 (1).png", tags: ["Matte", "F1"], category: 'Sports', type: 'Poster-Single' },
  { id: 1002, name: "Fallen Angel Blue", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.2, imageBefore: "/posters/FALLEN ANGEL BLUE A4.jpg (1).jpeg", imageAfter: "/posters/FALLEN ANGEL BLUE A4.jpg (1).jpeg", tags: ["Matte", "Art"], category: 'Abstract', type: 'Poster-Single' },
  { id: 1003, name: "Ferrari 488 Gt3 Race Car", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/FERRARI 488 GT3 RACE CAR A4 (1).png", imageAfter: "/posters/FERRARI 488 GT3 RACE CAR A4 (1).png", tags: ["Matte", "Auto"], category: 'Sports', type: 'Poster-Single' },
  { id: 1004, name: "Interstellar Movie", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.9, imageBefore: "/posters/INTERSTELLAR MOVIE A4.jpg (1).jpeg", imageAfter: "/posters/INTERSTELLAR MOVIE A4.jpg (1).jpeg", tags: ["Matte", "Cinematic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1005, name: "Johnwick Man Myth Legend Stare", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/JOHNWICK MAN MYTH LEGENT STARE A4.jpg (1).jpeg", imageAfter: "/posters/JOHNWICK MAN MYTH LEGENT STARE A4.jpg (1).jpeg", tags: ["Matte", "Cinematic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1006, name: "Johnwick Red Poster Gun Pointing", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/JOHNWICK RED POSTER GUN POINTING A4.jpg (1).jpeg", imageAfter: "/posters/JOHNWICK RED POSTER GUN POINTING A4.jpg (1).jpeg", tags: ["Matte", "Action"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1007, name: "Joker Directed By Todd Phillips", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/JOKER DIRECTED BY TODDPHILIP MOVIE.jpg (1).jpeg", imageAfter: "/posters/JOKER DIRECTED BY TODDPHILIP MOVIE.jpg (1).jpeg", tags: ["Matte", "Cinematic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1008, name: "Lewis Hamilton F1 Amg Petronas", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/LEWIS HAMILTON F1 AMG PETRONAS (1).png", imageAfter: "/posters/LEWIS HAMILTON F1 AMG PETRONAS (1).png", tags: ["Matte", "F1"], category: 'Sports', type: 'Poster-Single' },
  { id: 1009, name: "Logan One Last Time", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.9, imageBefore: "/posters/LOGAN MARCH 13 MOVIE ONE LAST TIME A4.jpg (1).jpeg", imageAfter: "/posters/LOGAN MARCH 13 MOVIE ONE LAST TIME A4.jpg (1).jpeg", tags: ["Matte", "Cinematic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1010, name: "Men Are Brave Batman", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/MEN ARE BRAVE BATMAN A4.jpg (1).jpeg", imageAfter: "/posters/MEN ARE BRAVE BATMAN A4.jpg (1).jpeg", tags: ["Matte", "Comic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1011, name: "Overthinking", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.2, imageBefore: "/posters/OVERTHINKING A4.jpg (1).jpeg", imageAfter: "/posters/OVERTHINKING A4.jpg (1).jpeg", tags: ["Matte", "Abstract"], category: 'Abstract', type: 'Poster-Single' },
  { id: 1012, name: "Porsche Blue 911 Gt3rs", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/PORSCHE BLUE 911 GT3RS (1).png", imageAfter: "/posters/PORSCHE BLUE 911 GT3RS (1).png", tags: ["Matte", "Auto"], category: 'Sports', type: 'Poster-Single' },
  { id: 1013, name: "Radio Head", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.4, imageBefore: "/posters/RADIO HEAD A4.jpg (1).jpeg", imageAfter: "/posters/RADIO HEAD A4.jpg (1).jpeg", tags: ["Matte", "Music"], category: 'Music', type: 'Poster-Single' },
  { id: 1014, name: "Retro Movie", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.8, imageBefore: "/posters/RETRO MOVIE A4.jpg (1).jpeg", imageAfter: "/posters/RETRO MOVIE A4.jpg (1).jpeg", tags: ["Matte", "Classic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1015, name: "River Rain", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.0, imageBefore: "/posters/RIVER RAIN A4.jpg (1).jpeg", imageAfter: "/posters/RIVER RAIN A4.jpg (1).jpeg", tags: ["Matte", "Nature"], category: 'Abstract', type: 'Poster-Single' },
  { id: 1016, name: "Rocky Glove", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/ROCKY GLOVE A4.jpg (1).jpeg", imageAfter: "/posters/ROCKY GLOVE A4.jpg (1).jpeg", tags: ["Matte", "Sports"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1017, name: "Superman Omnio", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.4, imageBefore: "/posters/SUPERMAN OMNIO A4.jpg (1).jpeg", imageAfter: "/posters/SUPERMAN OMNIO A4.jpg (1).jpeg", tags: ["Matte", "Comic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1018, name: "The Batman 2022", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/THE BATMAN 2022 MOVIE A4.jpg (1).jpeg", imageAfter: "/posters/THE BATMAN 2022 MOVIE A4.jpg (1).jpeg", tags: ["Matte", "Dark"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1019, name: "The Brutalist Adrian", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.2, imageBefore: "/posters/THE BRUTALIST ADRIAN A4.jpg (1).jpeg", imageAfter: "/posters/THE BRUTALIST ADRIAN A4.jpg (1).jpeg", tags: ["Matte", "Architecture"], category: 'Abstract', type: 'Poster-Single' },
  { id: 1020, name: "The Brutalist Stairs", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.3, imageBefore: "/posters/THE BRUTALIST STAIRS WALA A4.jpg (1).jpeg", imageAfter: "/posters/THE BRUTALIST STAIRS WALA A4.jpg (1).jpeg", tags: ["Matte", "Architecture"], category: 'Abstract', type: 'Poster-Single' },
  { id: 1021, name: "The Monster Anime", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/THE MONSTER ANIME A4.jpg (1).jpeg", imageAfter: "/posters/THE MONSTER ANIME A4.jpg (1).jpeg", tags: ["Matte", "Anime"], category: 'Anime', type: 'Poster-Single' },
  { id: 1022, name: "The Neighbourhood Movie", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/THE NEIGHBOURHOOD MOVIE A4.jpg (1).jpeg", imageAfter: "/posters/THE NEIGHBOURHOOD MOVIE A4.jpg (1).jpeg", tags: ["Matte", "Music"], category: 'Music', type: 'Poster-Single' },
  { id: 1023, name: "The Way Of The Warrior Bushido", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/THE WAY OF THE WARRIOR BUSHIDO CODE ANIME A4.jpg (1).jpeg", imageAfter: "/posters/THE WAY OF THE WARRIOR BUSHIDO CODE ANIME A4.jpg (1).jpeg", tags: ["Matte", "Anime"], category: 'Anime', type: 'Poster-Single' },
  { id: 1024, name: "The Wolf Of Wallstreet", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/THE WOLF OF WALLSTREET MOVIE A4.jpg (1).jpeg", imageAfter: "/posters/THE WOLF OF WALLSTREET MOVIE A4.jpg (1).jpeg", tags: ["Matte", "Money"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1025, name: "Venom Jumping Black", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/VENOM JUMPING BLACK MOVIE A4 (1).png", imageAfter: "/posters/VENOM JUMPING BLACK MOVIE A4 (1).png", tags: ["Matte", "Action"], category: 'Cinematic', type: 'Poster-Single' }
];

export const LOOKBOOKS: LookbookItem[] = [
  {
    id: 1,
    title: "The Cyber-Producer",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop",
    hotspots: [
      { id: 1, top: 45, left: 30, name: "Cyber-Deck Skin", price: "$19", link: "Cyber-Deck Overlay" },
      { id: 2, top: 60, left: 75, name: "Neon Desk Mat", price: "$55", link: "The Producer's Desk Mat" },
      { id: 3, top: 25, left: 85, name: "Glitch Poster", price: "$59", link: "Tokyo Nightfall Print" }
    ]
  },
  {
    id: 2,
    title: "Night City Rider",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=2070&auto=format&fit=crop",
    hotspots: [
      { id: 1, top: 55, left: 45, name: "Akira Frame Kit", price: "$19", link: "Akira Bike Frame Kit" },
      { id: 2, top: 30, left: 60, name: "Reflective Helmet Decal", price: "$15", link: "Helmet Decal Pack" }
    ]
  },
  {
    id: 3,
    title: "Retro Gaming Station",
    image: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?q=80&w=2000&auto=format&fit=crop",
    hotspots: [
      { id: 1, top: 65, left: 50, name: "Retro Console Skin", price: "$19", link: "Retro-Future Console Skin" },
      { id: 2, top: 20, left: 40, name: "Synthwave Wall Art", price: "$30", link: "Synthwave Poster" }
    ]
  }
];

export const FAQS: FAQItem[] = [
  { 
    question: "SYSTEM_CHECK: DURABILITY?", 
    answer: "Affirmative. Materials are 3M Controltac™. Weather-sealed. UV-resistant. Rated for 5+ years of outdoor exposure. Will survive the apocalypse." 
  },
  { 
    question: "QUERY: RESIDUE_ON_REMOVAL?", 
    answer: "Negative. Our adhesive technology allows for clean removal. No sticky residue left on your device. Swap skins as often as you swap identities." 
  },
  { 
    question: "LOGISTICS: SHIPPING_VECTOR?", 
    answer: "Global dispatch initiated within 48 hours. Tracking ID provided via encrypted channel (Email/WhatsApp). Free shipping on orders over 300." 
  }
];

export const UGC_POSTS: UGCPost[] = [
  { id: 1, user: "@cyber_dave", product: "Cyber-Deck Overlay", time: "2h ago", img: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=2000&auto=format&fit=crop" },
  { id: 2, user: "@neon_rider", product: "Holo-Glitch Pack", time: "5h ago", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop" },
  { id: 3, user: "@design_minds", product: "Tokyo Nightfall Print", time: "1d ago", img: "https://images.unsplash.com/photo-1550029402-226115b7c579?q=80&w=1965&auto=format&fit=crop" },
  { id: 4, user: "@future_arch", product: "Bauhaus Tech Poster", time: "2d ago", img: "https://images.unsplash.com/photo-1563770095-25f6f328a20d?q=80&w=2000&auto=format&fit=crop" },
  { id: 5, user: "@synth_wave", product: "Retro Console Skin", time: "3d ago", img: "https://images.unsplash.com/photo-1605901309584-818e25960b8f?q=80&w=2000&auto=format&fit=crop" }
];

export const SHOWCASE_ROW_1:ShowcaseImage[] = [
  { id: 1, url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop", user: "@kuro_visuals", alt: "Laptop Skin" },
  { id: 2, url: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=1974&auto=format&fit=crop", user: "@neon_dreamer", alt: "Wall Art" },
  { id: 3, url: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?q=80&w=2070&auto=format&fit=crop", user: "@cyber_pixel", alt: "Sticker Pack" },
  { id: 4, url: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=2070&auto=format&fit=crop", user: "@brutalist_hacker", alt: "Console Skin" }
];

export const SHOWCASE_ROW_2: ShowcaseImage[] = [
  { id: 5, url: "https://images.unsplash.com/photo-1612287232817-60286063faf4?q=80&w=2070&auto=format&fit=crop", user: "@mecha_fan", alt: "PC Setup" },
  { id: 6, url: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2070&auto=format&fit=crop", user: "@tokyo_nights", alt: "Neon Vibes" },
  { id: 7, url: "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=2070&auto=format&fit=crop", user: "@tech_nomad", alt: "Upgrade Kit" },
  { id: 8, url: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop", user: "@circuit_mind", alt: "Gold Detail" }
];