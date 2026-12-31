import type { LookbookItem } from '../shared/types';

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
