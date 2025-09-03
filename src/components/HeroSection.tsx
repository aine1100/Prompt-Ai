"use client";

import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const scrollToEnhancer = () => {
    document.getElementById('enhancer')?.scrollIntoView({ behavior: 'smooth' });
  };


  return (
    <section className="relative min-h-screen flex items-center px-6 pt-16">
      <div className="midday-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Version Badge */}
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 text-sm text-gray-400 border border-[#1A1A1A] rounded-full px-3 py-1">
                PromptAI v1.1 →
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-normal text-white mb-8 leading-tight">
              <span className="text-gray-500">Prompt enhancement, AI workflows, Enhancement</span>{' '}
              <span className="text-gray-500">reconciliation, Storage, Analytics</span>{' '}
              <span className="text-gray-500">Overview & your own Assistant</span>{' '}
              <span className="text-gray-500">made for</span>{' '}
              <span className="text-white">Developers</span>
            </h1>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="midday-btn-secondary flex items-center gap-2">
                Get Started
              </button>
              <button 
                onClick={scrollToEnhancer}
                className="midday-btn-primary flex items-center gap-2"
              >
                Enhance Prompt
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Disclaimer */}
            <p className="text-sm text-gray-500 mb-16">
              Start free trial, no credit card required.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-2xl font-medium text-white mb-1">10,000+</div>
                <div className="text-sm text-gray-400">Prompts</div>
              </div>
              <div>
                <div className="text-2xl font-medium text-white mb-1">6,200+</div>
                <div className="text-sm text-gray-400">Enhanced Prompts</div>
              </div>
             
            </div>
          </div>

          {/* Right Content - Dev Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#2A2A2A] p-2">
              {/* Subtle glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-50 rounded-2xl"></div>
              
              <img 
                src="/deve.jpg" 
                alt="Developer workspace showcasing PromptAI interface"
                className="w-full h-auto rounded-xl relative z-10"
              />
              
              {/* Floating elements */}
              <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md rounded-lg px-3 py-2 border border-[#1A1A1A]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-white">Live Enhancement</span>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md rounded-lg px-3 py-2 border border-[#1A1A1A]">
                <div className="text-xs text-gray-400">AI-Powered</div>
                <div className="text-sm text-white font-medium">PromptAI v1.1</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}