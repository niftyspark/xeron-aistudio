'use client';

import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative py-12 px-6 border-t border-white/10 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-black" />
          </div>
          <span className="font-black tracking-tighter text-accent">XERON_OS</span>
        </div>
        
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
          Decentralized Autonomous Execution Kernel
        </p>

        <div className="flex items-center gap-8">
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-accent transition-colors">
            Docs
          </a>
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-accent transition-colors">
            GitHub
          </a>
          <div className="flex items-center gap-2 px-3 py-1 border border-white/10">
            <div className="w-4 h-4 bg-accent flex items-center justify-center">
              <span className="text-[8px] font-bold text-black">B</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">Base</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
