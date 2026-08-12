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
  { id: 1001, name: "Charles Leclerc Orange F1", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/CHARLES LECLERC ORANGE F1 A4 (1).webp", imageAfter: "/posters/CHARLES LECLERC ORANGE F1 A4 (1).webp", tags: ["Matte", "F1"], category: 'Sports', type: 'Poster-Single' },
  { id: 1002, name: "Fallen Angel Blue", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.2, imageBefore: "/posters/FALLEN ANGEL BLUE A4.jpg (1).webp", imageAfter: "/posters/FALLEN ANGEL BLUE A4.jpg (1).webp", tags: ["Matte", "Art"], category: 'Abstract', type: 'Poster-Single' },
  { id: 1003, name: "Ferrari 488 Gt3 Race Car", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/FERRARI 488 GT3 RACE CAR A4 (1).webp", imageAfter: "/posters/FERRARI 488 GT3 RACE CAR A4 (1).webp", tags: ["Matte", "Auto"], category: 'Sports', type: 'Poster-Single' },
  { id: 1004, name: "Interstellar Movie", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.9, imageBefore: "/posters/INTERSTELLAR MOVIE A4.jpg (1).webp", imageAfter: "/posters/INTERSTELLAR MOVIE A4.jpg (1).webp", tags: ["Matte", "Cinematic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1005, name: "Johnwick Man Myth Legend Stare", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/JOHNWICK MAN MYTH LEGENT STARE A4.jpg (1).webp", imageAfter: "/posters/JOHNWICK MAN MYTH LEGENT STARE A4.jpg (1).webp", tags: ["Matte", "Cinematic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1006, name: "Johnwick Red Poster Gun Pointing", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/JOHNWICK RED POSTER GUN POINTING A4.jpg (1).webp", imageAfter: "/posters/JOHNWICK RED POSTER GUN POINTING A4.jpg (1).webp", tags: ["Matte", "Action"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1007, name: "Joker Directed By Todd Phillips", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/JOKER DIRECTED BY TODDPHILIP MOVIE.jpg (1).webp", imageAfter: "/posters/JOKER DIRECTED BY TODDPHILIP MOVIE.jpg (1).webp", tags: ["Matte", "Cinematic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1008, name: "Lewis Hamilton F1 Amg Petronas", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/LEWIS HAMILTON F1 AMG PETRONAS (1).webp", imageAfter: "/posters/LEWIS HAMILTON F1 AMG PETRONAS (1).webp", tags: ["Matte", "F1"], category: 'Sports', type: 'Poster-Single' },
  { id: 1009, name: "Logan One Last Time", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.9, imageBefore: "/posters/LOGAN MARCH 13 MOVIE ONE LAST TIME A4.jpg (1).webp", imageAfter: "/posters/LOGAN MARCH 13 MOVIE ONE LAST TIME A4.jpg (1).webp", tags: ["Matte", "Cinematic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1010, name: "Men Are Brave Batman", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/MEN ARE BRAVE BATMAN A4.jpg (1).webp", imageAfter: "/posters/MEN ARE BRAVE BATMAN A4.jpg (1).webp", tags: ["Matte", "Comic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1011, name: "Overthinking", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.2, imageBefore: "/posters/OVERTHINKING A4.jpg (1).webp", imageAfter: "/posters/OVERTHINKING A4.jpg (1).webp", tags: ["Matte", "Abstract"], category: 'Abstract', type: 'Poster-Single' },
  { id: 1012, name: "Porsche Blue 911 Gt3rs", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/PORSCHE BLUE 911 GT3RS (1).webp", imageAfter: "/posters/PORSCHE BLUE 911 GT3RS (1).webp", tags: ["Matte", "Auto"], category: 'Sports', type: 'Poster-Single' },
  { id: 1013, name: "Radio Head", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.4, imageBefore: "/posters/RADIO HEAD A4.jpg (1).webp", imageAfter: "/posters/RADIO HEAD A4.jpg (1).webp", tags: ["Matte", "Music"], category: 'Music', type: 'Poster-Single' },
  { id: 1014, name: "Retro Movie", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.8, imageBefore: "/posters/RETRO MOVIE A4.jpg (1).webp", imageAfter: "/posters/RETRO MOVIE A4.jpg (1).webp", tags: ["Matte", "Classic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1015, name: "River Rain", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.0, imageBefore: "/posters/RIVER RAIN A4.jpg (1).webp", imageAfter: "/posters/RIVER RAIN A4.jpg (1).webp", tags: ["Matte", "Nature"], category: 'Abstract', type: 'Poster-Single' },
  { id: 1016, name: "Rocky Glove", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/ROCKY GLOVE A4.jpg (1).webp", imageAfter: "/posters/ROCKY GLOVE A4.jpg (1).webp", tags: ["Matte", "Sports"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1017, name: "Superman Omnio", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.4, imageBefore: "/posters/SUPERMAN OMNIO A4.jpg (1).webp", imageAfter: "/posters/SUPERMAN OMNIO A4.jpg (1).webp", tags: ["Matte", "Comic"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1018, name: "The Batman 2022", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/THE BATMAN 2022 MOVIE A4.jpg (1).webp", imageAfter: "/posters/THE BATMAN 2022 MOVIE A4.jpg (1).webp", tags: ["Matte", "Dark"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1019, name: "The Brutalist Adrian", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.2, imageBefore: "/posters/THE BRUTALIST ADRIAN A4.jpg (1).webp", imageAfter: "/posters/THE BRUTALIST ADRIAN A4.jpg (1).webp", tags: ["Matte", "Architecture"], category: 'Abstract', type: 'Poster-Single' },
  { id: 1020, name: "The Brutalist Stairs", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.3, imageBefore: "/posters/THE BRUTALIST STAIRS WALA A4.jpg (1).webp", imageAfter: "/posters/THE BRUTALIST STAIRS WALA A4.jpg (1).webp", tags: ["Matte", "Architecture"], category: 'Abstract', type: 'Poster-Single' },
  { id: 1021, name: "The Monster Anime", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/THE MONSTER ANIME A4.jpg (1).webp", imageAfter: "/posters/THE MONSTER ANIME A4.jpg (1).webp", tags: ["Matte", "Anime"], category: 'Anime', type: 'Poster-Single' },
  { id: 1022, name: "The Neighbourhood Movie", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/THE NEIGHBOURHOOD MOVIE A4.jpg (1).webp", imageAfter: "/posters/THE NEIGHBOURHOOD MOVIE A4.jpg (1).webp", tags: ["Matte", "Music"], category: 'Music', type: 'Poster-Single' },
  { id: 1023, name: "The Way Of The Warrior Bushido", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/THE WAY OF THE WARRIOR BUSHIDO CODE ANIME A4.jpg (1).webp", imageAfter: "/posters/THE WAY OF THE WARRIOR BUSHIDO CODE ANIME A4.jpg (1).webp", tags: ["Matte", "Anime"], category: 'Anime', type: 'Poster-Single' },
  { id: 1024, name: "The Wolf Of Wallstreet", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/THE WOLF OF WALLSTREET MOVIE A4.jpg (1).webp", imageAfter: "/posters/THE WOLF OF WALLSTREET MOVIE A4.jpg (1).webp", tags: ["Matte", "Money"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1025, name: "Venom Jumping Black", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/VENOM JUMPING BLACK MOVIE A4 (1).webp", imageAfter: "/posters/VENOM JUMPING BLACK MOVIE A4 (1).webp", tags: ["Matte", "Action"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1026, name: "Badlwin Iv Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.9, imageBefore: "/posters/BADLWIN IV POSTER.webp", imageAfter: "/posters/BADLWIN IV POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1027, name: "Behind Toji Poster Jk", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.7, imageBefore: "/posters/BEHIND TOJI POSTER JK.webp", imageAfter: "/posters/BEHIND TOJI POSTER JK.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1028, name: "Berserk Red And Black Bestseller Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.6, imageBefore: "/posters/BERSERK RED AND BLACK BESTSELLER POSTER.webp", imageAfter: "/posters/BERSERK RED AND BLACK BESTSELLER POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1029, name: "Billie Elish Songs Posters", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.8, imageBefore: "/posters/BILLIE ELISH SONGS POSTERS.webp", imageAfter: "/posters/BILLIE ELISH SONGS POSTERS.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1030, name: "Breaking Bad Movie Mc Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.3, imageBefore: "/posters/BREAKING BAD MOVIE MC POSTER.webp", imageAfter: "/posters/BREAKING BAD MOVIE MC POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1031, name: "Charlie Chaplin What Art Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.9, imageBefore: "/posters/CHARLIE CHAPLIN WHAT ART POSTER.webp", imageAfter: "/posters/CHARLIE CHAPLIN WHAT ART POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1032, name: "Deadpool Design Flag Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.1, imageBefore: "/posters/DEADPOOL DESIGN FLAG POSTER.webp", imageAfter: "/posters/DEADPOOL DESIGN FLAG POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1033, name: "Deadpool Red And White Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.3, imageBefore: "/posters/DEADPOOL RED AND WHITE POSTER.webp", imageAfter: "/posters/DEADPOOL RED AND WHITE POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1034, name: "Death Note Light And Misa Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.0, imageBefore: "/posters/DEATH NOTE LIGHT AND MISA POSTER.webp", imageAfter: "/posters/DEATH NOTE LIGHT AND MISA POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1035, name: "Demon Mode Astaa From Black Clover Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.6, imageBefore: "/posters/DEMON MODE ASTAA FROM BLACK CLOVER POSTER.webp", imageAfter: "/posters/DEMON MODE ASTAA FROM BLACK CLOVER POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1036, name: "Demon Slayer Red Poster Of Tanjiro", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.0, imageBefore: "/posters/DEMON SLAYER RED POSTER OF TANJIRO.webp", imageAfter: "/posters/DEMON SLAYER RED POSTER OF TANJIRO.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1037, name: "Dhoni Finishes Off In Style Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.6, imageBefore: "/posters/DHONI FINISHES OFF IN STYLE POSTER.webp", imageAfter: "/posters/DHONI FINISHES OFF IN STYLE POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1038, name: "Doctor Doom Marvel Green Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.3, imageBefore: "/posters/DOCTOR DOOM MARVEL GREEN POSTER.webp", imageAfter: "/posters/DOCTOR DOOM MARVEL GREEN POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1039, name: "Dont Quit F1 Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/DONT QUIT F1 POSTER.webp", imageAfter: "/posters/DONT QUIT F1 POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1040, name: "Emimen Reborn Poster Magazine", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.9, imageBefore: "/posters/EMIMEN REBORN POSTER MAGAZINE.webp", imageAfter: "/posters/EMIMEN REBORN POSTER MAGAZINE.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1041, name: "Ferrari Red And Black Design Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.4, imageBefore: "/posters/FERRARI RED AND BLACK DESIGN POSTER.webp", imageAfter: "/posters/FERRARI RED AND BLACK DESIGN POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1042, name: "For Mustant Legendary", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.4, imageBefore: "/posters/FOR MUSTANT LEGENDARY.webp", imageAfter: "/posters/FOR MUSTANT LEGENDARY.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1043, name: "For Website Design (90)", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.4, imageBefore: "/posters/FOR WEBSITE DESIGN (90).webp", imageAfter: "/posters/FOR WEBSITE DESIGN (90).webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1044, name: "Ford Mustang Shelby Blue Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.9, imageBefore: "/posters/FORD MUSTANG SHELBY BLUE POSTER.webp", imageAfter: "/posters/FORD MUSTANG SHELBY BLUE POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1045, name: "Ford Vs Ferrari Movie Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/FORD VS FERRARI MOVIE POSTER.webp", imageAfter: "/posters/FORD VS FERRARI MOVIE POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1046, name: "Frieren Poster Black And White", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.1, imageBefore: "/posters/FRIEREN POSTER BLACK AND WHITE.webp", imageAfter: "/posters/FRIEREN POSTER BLACK AND WHITE.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1047, name: "Frieren Poster White", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/FRIEREN POSTER WHITE.webp", imageAfter: "/posters/FRIEREN POSTER WHITE.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1048, name: "Gt3 911 Red White", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.2, imageBefore: "/posters/GT3 911 RED WHITE.webp", imageAfter: "/posters/GT3 911 RED WHITE.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1049, name: "Gyomei Himejima Poster Demon Slayer", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/GYOMEI HIMEJIMA POSTER DEMON SLAYER.webp", imageAfter: "/posters/GYOMEI HIMEJIMA POSTER DEMON SLAYER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1050, name: "Hamilton 44 F1 Driver Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.0, imageBefore: "/posters/HAMILTON 44 F1 DRIVER POSTER.webp", imageAfter: "/posters/HAMILTON 44 F1 DRIVER POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1051, name: "Hamilton Ferrari Sf 29 Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/HAMILTON FERRARI SF 29 POSTER.webp", imageAfter: "/posters/HAMILTON FERRARI SF 29 POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1052, name: "Hellfire Cllub From Strange Things Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.6, imageBefore: "/posters/HELLFIRE CLLUB FROM STRANGE THINGS POSTER.webp", imageAfter: "/posters/HELLFIRE CLLUB FROM STRANGE THINGS POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1053, name: "Interstellar Movie 2", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.7, imageBefore: "/posters/INTERSTELLAR MOVIE 2.webp", imageAfter: "/posters/INTERSTELLAR MOVIE 2.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1054, name: "Iron Man Collage Red Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.1, imageBefore: "/posters/IRON MAN COLLAGE RED POSTER.webp", imageAfter: "/posters/IRON MAN COLLAGE RED POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1055, name: "Iron Man Red Shiny Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/IRON MAN RED SHINY POSTER.webp", imageAfter: "/posters/IRON MAN RED SHINY POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1056, name: "Its My Soul Brook Onepiece", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.9, imageBefore: "/posters/ITS MY SOUL BROOK ONEPIECE.webp", imageAfter: "/posters/ITS MY SOUL BROOK ONEPIECE.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1057, name: "Kimi Raikkonen F1 Driver Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/KIMI RAIKKONEN F1 DRIVER POSTER.webp", imageAfter: "/posters/KIMI RAIKKONEN F1 DRIVER POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1058, name: "King Of Curses Sukuna Poster Jjk", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.4, imageBefore: "/posters/KING OF CURSES SUKUNA POSTER JJK.webp", imageAfter: "/posters/KING OF CURSES SUKUNA POSTER JJK.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1059, name: "Kobe Bryant 24 Yellow Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/KOBE BRYANT 24 YELLOW POSTER.webp", imageAfter: "/posters/KOBE BRYANT 24 YELLOW POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1060, name: "Kungfu Panda Meditating Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/KUNGFU PANDA MEDITATING POSTER.webp", imageAfter: "/posters/KUNGFU PANDA MEDITATING POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1061, name: "Lando Morris Poster Orange", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.3, imageBefore: "/posters/LANDO MORRIS POSTER ORANGE.webp", imageAfter: "/posters/LANDO MORRIS POSTER ORANGE.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1062, name: "Lionel Messi Football Red Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.6, imageBefore: "/posters/LIONEL MESSI FOOTBALL RED POSTER.webp", imageAfter: "/posters/LIONEL MESSI FOOTBALL RED POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1063, name: "Loki Poster Green And Yellow", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.8, imageBefore: "/posters/LOKI POSTER GREEN AND YELLOW.webp", imageAfter: "/posters/LOKI POSTER GREEN AND YELLOW.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1064, name: "Loki Poster Smiling White", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/LOKI POSTER SMILING WHITE.webp", imageAfter: "/posters/LOKI POSTER SMILING WHITE.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1065, name: "Luffy Mugiwara Bestseller Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.7, imageBefore: "/posters/LUFFY MUGIWARA BESTSELLER POSTER.webp", imageAfter: "/posters/LUFFY MUGIWARA BESTSELLER POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1066, name: "Messie 10 Goat Poster Blue Red And White", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/MESSIE 10 GOAT POSTER BLUE RED AND WHITE.webp", imageAfter: "/posters/MESSIE 10 GOAT POSTER BLUE RED AND WHITE.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1067, name: "Messie With Football Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.8, imageBefore: "/posters/MESSIE WITH FOOTBALL POSTER.webp", imageAfter: "/posters/MESSIE WITH FOOTBALL POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1068, name: "Michael Jackson Dangerous Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/MICHAEL JACKSON DANGEROUS POSTER.webp", imageAfter: "/posters/MICHAEL JACKSON DANGEROUS POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1069, name: "Mike Tyson Boxing Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.8, imageBefore: "/posters/MIKE TYSON BOXING POSTER.webp", imageAfter: "/posters/MIKE TYSON BOXING POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1070, name: "Mohammed Ali Boxing Red", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.9, imageBefore: "/posters/MOHAMMED ALI BOXING RED.webp", imageAfter: "/posters/MOHAMMED ALI BOXING RED.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1071, name: "Neymar Jr Poster Blue And Black", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.9, imageBefore: "/posters/NEYMAR JR POSTER BLUE AND BLACK.webp", imageAfter: "/posters/NEYMAR JR POSTER BLUE AND BLACK.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1072, name: "Nirvana Poster Band Grey And Yellow", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.0, imageBefore: "/posters/NIRVANA POSTER BAND GREY AND YELLOW.webp", imageAfter: "/posters/NIRVANA POSTER BAND GREY AND YELLOW.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1073, name: "Nothing Is Impossing Ronaldo Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/NOTHING IS IMPOSSING RONALDO POSTER.webp", imageAfter: "/posters/NOTHING IS IMPOSSING RONALDO POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1074, name: "Obito Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.7, imageBefore: "/posters/OBITO POSTER.webp", imageAfter: "/posters/OBITO POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1075, name: "One Piece Manga Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.4, imageBefore: "/posters/ONE PIECE  MANGA POSTER.webp", imageAfter: "/posters/ONE PIECE  MANGA POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1076, name: "Onepiece Luffy Manga Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.9, imageBefore: "/posters/ONEPIECE LUFFY MANGA POSTER.webp", imageAfter: "/posters/ONEPIECE LUFFY MANGA POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1077, name: "Porsche 911 Poster Blue And Redefined", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.3, imageBefore: "/posters/PORSCHE 911 POSTER BLUE AND REDEFINED.webp", imageAfter: "/posters/PORSCHE 911 POSTER BLUE AND REDEFINED.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1078, name: "Redbull At Pitstop Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/REDBULL AT PITSTOP POSTER.webp", imageAfter: "/posters/REDBULL AT PITSTOP POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1079, name: "Ronaldo Cr7 Red Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.0, imageBefore: "/posters/RONALDO CR7 RED POSTER.webp", imageAfter: "/posters/RONALDO CR7 RED POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1080, name: "Ronaldo Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.4, imageBefore: "/posters/RONALDO POSTER.webp", imageAfter: "/posters/RONALDO POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1081, name: "Sakamoto Days Anime Whole Crew Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.8, imageBefore: "/posters/SAKAMOTO DAYS ANIME WHOLE CREW POSTER.webp", imageAfter: "/posters/SAKAMOTO DAYS ANIME WHOLE CREW POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1082, name: "Sakamoto Days Only Sakamoto Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/SAKAMOTO DAYS ONLY SAKAMOTO POSTER.webp", imageAfter: "/posters/SAKAMOTO DAYS ONLY SAKAMOTO POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1083, name: "Shelby Red Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.6, imageBefore: "/posters/SHELBY RED POSTER.webp", imageAfter: "/posters/SHELBY RED POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1084, name: "Spiderman Great Power Great Responsibilty Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/SPIDERMAN GREAT POWER GREAT RESPONSIBILTY POSTER.webp", imageAfter: "/posters/SPIDERMAN GREAT POWER GREAT RESPONSIBILTY POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1085, name: "Spiderman Red Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/SPIDERMAN RED  POSTER.webp", imageAfter: "/posters/SPIDERMAN RED  POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1086, name: "Spiderman Turning Otherside", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.5, imageBefore: "/posters/SPIDERMAN TURNING OTHERSIDE.webp", imageAfter: "/posters/SPIDERMAN TURNING OTHERSIDE.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1087, name: "Spy X Family Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.6, imageBefore: "/posters/SPY X FAMILY POSTER.webp", imageAfter: "/posters/SPY X FAMILY POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1088, name: "Sza Sos Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.0, imageBefore: "/posters/SZA SOS POSTER.webp", imageAfter: "/posters/SZA SOS POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1089, name: "Tengen Poster From Demon Slayer", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.1, imageBefore: "/posters/TENGEN POSTER FROM DEMON SLAYER.webp", imageAfter: "/posters/TENGEN POSTER FROM DEMON SLAYER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1090, name: "The Beatls Black Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.1, imageBefore: "/posters/THE BEATLS BLACK POSTER.webp", imageAfter: "/posters/THE BEATLS BLACK POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1091, name: "The Boys Poster Middle Finger", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.3, imageBefore: "/posters/THE BOYS POSTER MIDDLE FINGER.webp", imageAfter: "/posters/THE BOYS POSTER MIDDLE FINGER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1092, name: "The Dark Knight Joker And Batman Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.1, imageBefore: "/posters/THE DARK KNIGHT JOKER AND BATMAN POSTER.webp", imageAfter: "/posters/THE DARK KNIGHT JOKER AND BATMAN POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1093, name: "The Dark Knight Movie Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.9, imageBefore: "/posters/THE DARK KNIGHT MOVIE POSTER.webp", imageAfter: "/posters/THE DARK KNIGHT MOVIE POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1094, name: "The Fearless Emperor Shivaji", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.6, imageBefore: "/posters/THE FEARLESS EMPEROR SHIVAJI.webp", imageAfter: "/posters/THE FEARLESS EMPEROR SHIVAJI.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1095, name: "The Godfather Movie Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/THE GODFATHER MOVIE POSTER.webp", imageAfter: "/posters/THE GODFATHER MOVIE POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1096, name: "The Wolf Of Wallstreet Showing Dollar Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.3, imageBefore: "/posters/THE WOLF OF WALLSTREET SHOWING DOLLAR POSTER.webp", imageAfter: "/posters/THE WOLF OF WALLSTREET SHOWING DOLLAR POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1097, name: "Tokyo National Museum", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.8, imageBefore: "/posters/TOKYO NATIONAL MUSEUM.webp", imageAfter: "/posters/TOKYO NATIONAL MUSEUM.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1098, name: "Uzumaki Naruto Orange Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.0, imageBefore: "/posters/UZUMAKI NARUTO ORANGE POSTER.webp", imageAfter: "/posters/UZUMAKI NARUTO ORANGE POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1099, name: "Vagabond 18-04", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.9, imageBefore: "/posters/VAGABOND 18-04.webp", imageAfter: "/posters/VAGABOND 18-04.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1100, name: "Vinland Saga Thorfinn Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.8, imageBefore: "/posters/VINLAND SAGA THORFINN POSTER.webp", imageAfter: "/posters/VINLAND SAGA THORFINN POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1101, name: "Virat Kohli Believe Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.2, imageBefore: "/posters/VIRAT KOHLI BELIEVE POSTER.webp", imageAfter: "/posters/VIRAT KOHLI BELIEVE POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1102, name: "Virat Kohli Holdin Cup Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.7, imageBefore: "/posters/VIRAT KOHLI HOLDIN CUP POSTER.webp", imageAfter: "/posters/VIRAT KOHLI HOLDIN CUP POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1103, name: "What If It Work Out Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.1, imageBefore: "/posters/WHAT IF IT WORK OUT POSTER.webp", imageAfter: "/posters/WHAT IF IT WORK OUT POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1104, name: "What If You Fly", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.3, imageBefore: "/posters/WHAT IF YOU FLY.webp", imageAfter: "/posters/WHAT IF YOU FLY.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1105, name: "Why So Serious Joker Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.6, imageBefore: "/posters/WHY SO SERIOUS JOKER POSTER].webp", imageAfter: "/posters/WHY SO SERIOUS JOKER POSTER].webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1106, name: "Work Hard Dream Big Ronaldo Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 8.9, imageBefore: "/posters/WORK HARD DREAM BIG RONALDO POSTER.webp", imageAfter: "/posters/WORK HARD DREAM BIG RONALDO POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1107, name: "You Have No Enemies Poster Vinlandsaga", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.1, imageBefore: "/posters/YOU HAVE NO ENEMIES POSTER VINLANDSAGA.webp", imageAfter: "/posters/YOU HAVE NO ENEMIES POSTER VINLANDSAGA.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1108, name: "Your Name The Movie Poster", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.2, imageBefore: "/posters/YOUR NAME THE MOVIE POSTER.webp", imageAfter: "/posters/YOUR NAME THE MOVIE POSTER.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' },
  { id: 1109, name: "Yujji Itadori Poster From Jjk", description: "Premium A4 Archive Poster. High-fidelity gallery print.", price: "79.00", originalPrice: "99.00", vibeScore: 9.1, imageBefore: "/posters/YUJJI ITADORI POSTER FROM JJK.webp", imageAfter: "/posters/YUJJI ITADORI POSTER FROM JJK.webp", tags: ["Matte"], category: 'Cinematic', type: 'Poster-Single' }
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

export const SHOWCASE_ROW_1: ShowcaseImage[] = [
  { id: 1, url: "/portfolio images/WhatsApp Image 2026-08-11 at 10.10.14 AM (1).jpeg", user: "@yume_fan", alt: "Portfolio Image 1" },
  { id: 2, url: "/portfolio images/WhatsApp Image 2026-08-11 at 10.10.14 AM.jpeg", user: "@cyber_dave", alt: "Portfolio Image 2" },
  { id: 3, url: "/portfolio images/WhatsApp Image 2026-08-11 at 10.10.15 AM.jpeg", user: "@neon_rider", alt: "Portfolio Image 3" },
  { id: 4, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.49 AM (1).jpeg", user: "@design_minds", alt: "Portfolio Image 4" },
  { id: 5, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.49 AM.jpeg", user: "@future_arch", alt: "Portfolio Image 5" },
  { id: 6, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.50 AM (1).jpeg", user: "@synth_wave", alt: "Portfolio Image 6" },
  { id: 7, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.50 AM (2).jpeg", user: "@kuro_visuals", alt: "Portfolio Image 7" },
  { id: 8, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.50 AM.jpeg", user: "@neon_dreamer", alt: "Portfolio Image 8" }
];

export const SHOWCASE_ROW_2: ShowcaseImage[] = [
  { id: 9, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.51 AM (1).jpeg", user: "@cyber_pixel", alt: "Portfolio Image 9" },
  { id: 10, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.51 AM (2).jpeg", user: "@brutalist_hacker", alt: "Portfolio Image 10" },
  { id: 11, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.51 AM (3).jpeg", user: "@mecha_fan", alt: "Portfolio Image 11" },
  { id: 12, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.51 AM.jpeg", user: "@tokyo_nights", alt: "Portfolio Image 12" },
  { id: 13, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.52 AM (1).jpeg", user: "@tech_nomad", alt: "Portfolio Image 13" },
  { id: 14, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.52 AM.jpeg", user: "@circuit_mind", alt: "Portfolio Image 14" },
  { id: 15, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.53 AM (1).jpeg", user: "@anime_core", alt: "Portfolio Image 15" },
  { id: 16, url: "/portfolio images/WhatsApp Image 2026-08-13 at 1.21.53 AM.jpeg", user: "@yume_collector", alt: "Portfolio Image 16" }
];