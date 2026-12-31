import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { POSTERS, STICKERS } from '../data';

interface CategoryNavProps {
  onOpenCollection: (type: string) => void;
}

const categories = [
  { id: 'Cinematic', description: 'Movies & TV Shows', cover: 1004, position: '50% 47%' },
  { id: 'Anime', description: 'Manga & Anime Art', cover: 1021, position: '50% 43%' },
  { id: 'Sports', description: 'F1, Football & More', cover: 1003, position: '50% 50%' },
  { id: 'Abstract', description: 'Art & Architecture', cover: 1002, position: '50% 49%' },
  { id: 'Music', description: 'Bands & Artists', cover: 1013, position: '50% 53%' },
  { id: 'Stickers', label: 'Stickers & Skins', description: 'Device Upgrades', cover: 1, position: '50% 50%' },
  { id: 'All', label: 'View All', description: 'Full Collection', cover: 1018, position: '50% 49%' },
  { id: 'drops', label: 'Limited Drops', description: 'Exclusive & Rare', cover: 1054, position: '50% 48%' },
].map(category => ({
  ...category,
  image: [...POSTERS, ...STICKERS].find(product => product.id === category.cover)?.imageAfter,
}));

const CategoryNav: React.FC<CategoryNavProps> = ({ onOpenCollection }) => (
  <section aria-labelledby="category-title" className="py-16 bg-neutral-900">
    <div className="container mx-auto px-6">
      <p className="text-xs font-bold tracking-[0.3em] text-amber-500 mb-3 uppercase">Quick Access</p>
      <h2 id="category-title" className="text-2xl md:text-4xl font-black tracking-tighter uppercase mb-8">Browse by Category</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[148px] lg:auto-rows-[180px] gap-3 md:gap-4">
        {categories.map(cat => {
          const hero = cat.id === 'Cinematic';
          const stickers = cat.id === 'Stickers';
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => cat.id === 'drops'
                ? document.getElementById('drops')?.scrollIntoView({ behavior: 'smooth' })
                : onOpenCollection(cat.id)}
              className={`group isolate relative rounded-2xl overflow-hidden bg-zinc-900 text-left text-[#fff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 ${hero ? 'col-span-2 row-span-2' : stickers ? 'col-span-2' : ''}`}
            >
              {/* Zoom past the concrete border of the catalog's framed poster photos. */}
              <img
                alt="" loading="lazy" decoding="async" src={cat.image}
                style={{ objectPosition: cat.position }}
                className={`absolute -z-20 top-0 h-full max-w-none object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105 ${stickers ? 'w-full left-0' : 'w-[204%] left-[-52%]'}`}
              />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-zinc-950 via-zinc-950/25 to-transparent" />
              <ArrowUpRight aria-hidden="true" className="absolute right-3 top-3 rounded-full bg-zinc-950/55 p-1.5 w-8 h-8 group-hover:bg-amber-600 transition-colors" />
              <span className={`absolute inset-x-0 bottom-0 ${hero ? 'p-6 md:p-8' : 'p-3 lg:p-5'}`}>
                <span className={`block font-black uppercase tracking-tight leading-tight ${hero ? 'text-3xl lg:text-4xl' : 'text-sm lg:text-xl'}`}>{cat.label ?? cat.id}</span>
                <span className="block mt-1 text-[11px] lg:text-xs text-zinc-200">{cat.description}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  </section>
);

export default CategoryNav;
