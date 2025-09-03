"use client";

import { Sparkles, Github, Twitter, Linkedin, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#1A1A1A] py-16 px-6">
      <div className="midday-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Features */}
          <div>
            <h4 className="text-white font-medium mb-4">Features</h4>
            <ul className="space-y-3">
              <li><a href="#overview" className="midday-text-small hover:text-white transition-colors">Overview</a></li>
              <li><a href="#inbox" className="midday-text-small hover:text-white transition-colors">Inbox</a></li>
              <li><a href="#vault" className="midday-text-small hover:text-white transition-colors">Vault</a></li>
              <li><a href="#tracker" className="midday-text-small hover:text-white transition-colors">Tracker</a></li>
              <li><a href="#invoice" className="midday-text-small hover:text-white transition-colors">Invoice</a></li>
              <li><a href="#pricing" className="midday-text-small hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#engine" className="midday-text-small hover:text-white transition-colors">Engine</a></li>
              <li><a href="#download" className="midday-text-small hover:text-white transition-colors">Download</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-medium mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#github" className="midday-text-small hover:text-white transition-colors">Github</a></li>
              <li><a href="#support" className="midday-text-small hover:text-white transition-colors">Support</a></li>
              <li><a href="#privacy" className="midday-text-small hover:text-white transition-colors">Privacy policy</a></li>
              <li><a href="#terms" className="midday-text-small hover:text-white transition-colors">Terms and Conditions</a></li>
              <li><a href="#branding" className="midday-text-small hover:text-white transition-colors">Branding</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-medium mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#story" className="midday-text-small hover:text-white transition-colors">Story</a></li>
              <li><a href="#updates" className="midday-text-small hover:text-white transition-colors">Updates</a></li>
              <li><a href="#open-startup" className="midday-text-small hover:text-white transition-colors">Open startup</a></li>
              <li><a href="#oss-friends" className="midday-text-small hover:text-white transition-colors">OSS friends</a></li>
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-white" />
              <span className="text-white text-sm">Star</span>
              <span className="midday-text-small">117K</span>
            </div>
            
            <div className="flex items-center gap-4 mb-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-[#0A0A0A] border border-[#1A1A1A] rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white"
              />
              <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1A1A1A] pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Sparkles className="w-5 h-5 text-white" />
            <span className="text-white font-medium">PromptAI</span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="midday-text-small">Run your business smarter.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}