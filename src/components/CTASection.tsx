"use client";

import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="midday-section">
      <div className="midday-container">
        <div className="text-left max-w-4xl">
          <div className="mb-8">
            <span className="midday-text-small border border-[#1A1A1A] rounded-full px-3 py-1">
              PromptAI v1.1 →
            </span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-normal text-white mb-8 leading-tight">
            Prompt enhancement, AI workflows, Enhancement reconciliation, Storage, 
            Analytics Overview & your own Assistant made for{' '}
            <span className="text-white">Developers</span>
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button className="midday-btn-primary flex items-center gap-2">
           Get Started
            </button>
            <button className="midday-btn-secondary flex items-center gap-2">
             Enhance Prompt
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <p className="midday-text-small mb-12">
            Start free trial, no credit card required.
          </p>

          {/* Stats */}
          <div className="midday-stats-grid max-w-2xl">
            <div>
              <div className="text-2xl font-medium text-white mb-1">10,000+</div>
              <div className="midday-text-small">Prompts</div>
            </div>
            <div>
              <div className="text-2xl font-medium text-white mb-1">6,200+</div>
              <div className="midday-text-small">Enhanced Prompts</div>
            </div>
           
          </div>
        </div>
      </div>
    </section>
  );
}