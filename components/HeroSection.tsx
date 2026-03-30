import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HeroSection: React.FC = () => {
  const words = ["Laptop", "Bike", "Workspace", "Console", "Reality"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500); // slightly faster pacing for better energy
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <div className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-black">
      
      {/* ── Premium Aesthetic Grid ── */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] md:bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_100%_100%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none opacity-50"></div>

      {/* ── Dynamic Mobile-First Light Orbs ── */}
      <div className="absolute top-0 right-0 w-[150vw] md:w-[60vw] h-[150vw] md:h-[60vw] bg-purple-600/20 md:bg-purple-600/30 rounded-full blur-[100px] md:blur-[150px] pointer-events-none animate-pulse -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="absolute bottom-0 left-0 w-[150vw] md:w-[50vw] h-[150vw] md:h-[50vw] bg-blue-600/20 md:bg-blue-600/20 rounded-full blur-[100px] md:blur-[130px] pointer-events-none translate-y-1/3 -translate-x-1/3" style={{ animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite reverse' }}></div>
      
      {/* Extra center glow specifically for keeping mobile vibrant */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] bg-pink-500/10 rounded-full blur-[100px] pointer-events-none md:hidden" style={{ animation: 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>

      <div className="z-10 text-center px-4 w-full mt-[-5vh]">
        <h2 className="text-sm md:text-xl font-medium tracking-[0.5em] text-neutral-400 mb-6 uppercase">
          Est. 2025 • The Curated Lifestyle
        </h2>
        <h1 className="text-[14vw] md:text-8xl lg:text-9xl font-black tracking-tighter mb-6 md:mb-8 leading-none flex flex-col items-center">
          <span className="drop-shadow-2xl">ELEVATE YOUR</span>
          {/* Stable height wrapper to prevent button jumping */}
          <div className="h-[1.2em] relative flex justify-center w-full mt-2">
            <AnimatePresence>
              <motion.span
                key={words[index]}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-lg"
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </div>
        </h1>
        <a href="#collection" className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-bold tracking-widest shadow-[0_0_40px_rgba(168,85,247,0.3)] hover:shadow-[0_0_60px_rgba(168,85,247,0.5)] hover:bg-white hover:text-black transition-all duration-500 mt-4 hover:scale-105 active:scale-95">
          EXPLORE THE DROP
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
      <div className="absolute inset-x-0 bottom-10 flex justify-center text-neutral-500 pointer-events-none">
        <div className="animate-bounce">
          <span className="text-xs uppercase tracking-widest pl-1 drop-shadow-md text-white/40">Scroll</span>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
