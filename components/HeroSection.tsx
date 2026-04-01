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
    <div className="relative h-screen flex flex-col justify-center items-center overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[40vw] h-[40vw] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="z-10 text-center px-4 w-full">
        <h2 className="text-lg md:text-xl font-medium tracking-[0.5em] text-neutral-400 mb-6 uppercase">
          Est. 2025 • The Curated Lifestyle
        </h2>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-8 leading-none flex flex-col items-center">
          <span>ELEVATE YOUR</span>
          {/* Stable height wrapper to prevent button jumping */}
          <div className="h-[1.2em] relative flex justify-center w-full mt-2">
            <AnimatePresence>
              <motion.span
                key={words[index]}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600"
              >
                {words[index]}
              </motion.span>
            </AnimatePresence>
          </div>
        </h1>
        <a href="#collection" className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white font-bold tracking-widest hover:bg-white hover:text-black transition-all duration-300 mt-4 hover:scale-105">
          EXPLORE THE DROP
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
      <div className="absolute inset-x-0 bottom-10 flex justify-center text-neutral-500 pointer-events-none">
        <div className="animate-bounce">
          <span className="text-xs uppercase tracking-widest pl-1 text-white/60 drop-shadow-md">Scroll</span>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
