import React from 'react';
import { handleManualInquiry } from '../utils';
import { Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-neutral-950 text-white py-24 border-t border-white/5 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div>
            <h3 className="text-3xl font-black mb-4 tracking-tighter">
              YUMECAV <span className="text-purple-500">.</span>
            </h3>
            <p className="text-neutral-400 max-w-sm mb-8">
              Default is death. We create aesthetic upgrades and digital artifacts for the new generation.
            </p>
            <div className="flex items-center gap-4">
               <a href="#" aria-label="Instagram" className="p-3 bg-neutral-900 rounded-full hover:bg-purple-600 transition-colors">
                  <Instagram className="w-5 h-5" />
               </a>
               <a href="#" aria-label="Twitter" className="p-3 bg-neutral-900 rounded-full hover:bg-purple-600 transition-colors">
                  <Twitter className="w-5 h-5" />
               </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="md:justify-self-center">
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-neutral-400">Archive</h4>
            <ul className="space-y-4">
              <li><a href="#collection" className="text-neutral-300 hover:text-purple-400 transition-colors text-sm font-medium">Wall Art</a></li>
              <li><a href="#collection" className="text-neutral-300 hover:text-purple-400 transition-colors text-sm font-medium">Stickers & Skins</a></li>
              <li><a href="#drops" className="text-neutral-300 hover:text-purple-400 transition-colors text-sm font-medium">Limited Drops</a></li>
            </ul>
          </div>

          {/* Support / B2B */}
          <div className="md:justify-self-end">
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-neutral-400">Connect</h4>
            <ul className="space-y-4">
              <li>
                <button onClick={() => handleManualInquiry("Bulk B2B Inquiry")} className="text-neutral-300 hover:text-purple-400 transition-colors text-sm font-medium text-left">
                  B2B Pricing
                </button>
              </li>
              <li><a href="#" className="text-neutral-300 hover:text-purple-400 transition-colors text-sm font-medium">Shipping & Returns</a></li>
              <li><a href="#" className="text-neutral-300 hover:text-purple-400 transition-colors text-sm font-medium">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 font-mono">
          <p>&copy; {new Date().getFullYear()} YUMECAV. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
             <a href="#" className="hover:text-white transition-colors">TERMS</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
