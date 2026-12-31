import React, { useRef, useState } from 'react';
import { ArrowUpRight, Expand, Instagram, RefreshCw, X } from 'lucide-react';
import { useCommunityFeed, type FeedPost } from './useCommunityFeed';

const UGCSection: React.FC = () => {
  const { section, posts, status, refresh } = useCommunityFeed();
  const [selected, setSelected] = useState<FeedPost | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section ref={section} id="live-feed" aria-labelledby="feed-title" className="scroll-mt-16 py-16 md:py-24 bg-black border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className={`h-2.5 w-2.5 rounded-full ${status === 'offline' ? 'bg-zinc-400' : 'bg-red-500 motion-safe:animate-pulse'}`} />
            <span className="text-xs font-black tracking-[0.2em] uppercase">Live Feed</span>
          </div>
          <button type="button" onClick={refresh} disabled={status === 'loading'}
            className="inline-flex items-center gap-2 text-xs font-bold hover:text-amber-500 py-3">
            <RefreshCw size={15} className={status === 'loading' ? 'motion-safe:animate-spin' : ''} />
            Refresh
          </button>
        </div>
        <h2 id="feed-title" className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-none mb-8">
          Signals from the Underground
        </h2>
        <div role="status">
          {status === 'offline' && <p className="mb-4 text-sm">Couldn’t refresh the feed. Try again shortly.</p>}
          {status === 'ready' && !posts.length && <p className="mb-4">No features yet. Tag @yumecav to share your setup.</p>}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {posts.map((post, i) => (
            <button key={post.image} type="button" aria-label={`View ${post.title}`}
              onClick={() => { setSelected(post); dialog.current?.showModal(); }}
              className={`relative group rounded-2xl overflow-hidden bg-zinc-900 text-[#fff] text-left ${i === 0 ? 'col-span-2 md:col-span-1 md:row-span-2 min-h-80' : 'aspect-[4/5] md:aspect-[5/4]'}`}>
              <img src={post.image} alt="" loading="lazy" decoding="async"
                className="absolute inset-0 w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/95 to-transparent pt-16 p-4 font-bold text-sm md:text-lg">{post.title}</span>
              <Expand aria-hidden="true" size={32} className="absolute top-3 right-3 bg-zinc-950/60 rounded-full p-2" />
            </button>
          ))}
        </div>

        <a href="https://www.instagram.com/yumecav/" target="_blank" rel="noopener noreferrer"
          className="mt-6 flex items-center gap-4 rounded-2xl border border-white/10 p-5 hover:border-amber-500">
          <Instagram className="text-amber-500 shrink-0" />
          <span className="font-bold text-sm md:text-base">Tag @yumecav on Instagram to be featured</span>
          <ArrowUpRight className="ml-auto shrink-0" />
        </a>
      </div>

      <dialog ref={dialog} aria-label={selected?.title} onClose={() => setSelected(null)}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
        className="m-auto rounded-2xl bg-zinc-950 text-[#fff] backdrop:bg-zinc-950/85 max-w-[92vw]">
        <button type="button" aria-label="Close photo" onClick={() => dialog.current?.close()}
          className="absolute right-3 top-3 bg-zinc-950/80 rounded-full p-3"><X size={20} /></button>
        {selected && <img src={selected.image} alt={selected.title} className="max-h-[80vh] w-auto object-contain" />}
        <p className="p-4 text-center font-bold">{selected?.title}</p>
      </dialog>
    </section>
  );
};

export default UGCSection;
