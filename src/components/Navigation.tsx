"use client";

import { Sparkles } from 'lucide-react';

export default function Navigation() {
  return (
    <nav className="midday-nav">
      <div className="midday-container">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-white" />
            <span className="text-lg font-medium text-white">PromptAI</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="midday-text-small hover:text-white transition-colors">Features</a>
            <a href="#how it works" className="midday-text-small hover:text-white transition-colors">how it works</a>
            <a href="#contact" className="midday-text-small hover:text-white transition-colors">Contact</a>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="midday-text-small hover:text-white transition-colors px-4 py-2">Sign in</button>
          </div>
        </div>
      </div>
    </nav>
  );
}