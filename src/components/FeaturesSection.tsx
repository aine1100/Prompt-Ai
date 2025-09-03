"use client";

import {
  Briefcase,
  Palette,
  Search,
  Zap,
  Shield,
  Clock,
  CheckCircle,
} from "lucide-react";

export default function FeaturesSection() {
  return (
    <section id="features" className="midday-section">
      <div className="midday-container">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-normal text-white mb-6 leading-tight">
            Everything you need
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            From automated prompt enhancement to conversing with your AI models
            and consolidating all your workflows
          </p>
        </div>

        {/* Main Feature */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <h3 className="text-4xl font-normal text-white mb-6 leading-tight">
              Prompt enhancement
            </h3>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Bring your own prompts. We connect to over 20,000+ AI models in 33
              countries across US, Canada, UK and Europe. Keep tabs on your
              expenses and income, and gain a clear picture of your
              business&apos;s financial track record and current situation.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="text-white">Professional styling</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="text-white">Creative enhancement</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="text-white">SEO optimization</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="text-white">
                  Unified prompt overview across all your accounts
                </span>
              </div>
            </div>
          </div>

          {/* Feature Preview - Laptop Mockup */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#2A2A2A] p-4">
              {/* Subtle glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-50 rounded-2xl"></div>

              <img
                src="/mockup.jpg"
                alt="PromptAI dashboard mockup showing prompt enhancement features"
                className="w-full h-auto rounded-xl relative z-10"
              />

              {/* Feature badges */}
              <div className="absolute top-6 left-6 space-y-2">
                <div className="bg-black/80 backdrop-blur-md rounded-lg px-3 py-2 border border-[#1A1A1A]">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-3 h-3 text-blue-400" />
                    <span className="text-xs text-white">Professional</span>
                  </div>
                </div>
                <div className="bg-black/80 backdrop-blur-md rounded-lg px-3 py-2 border border-[#1A1A1A]">
                  <div className="flex items-center gap-2">
                    <Palette className="w-3 h-3 text-purple-400" />
                    <span className="text-xs text-white">Creative</span>
                  </div>
                </div>
              </div>

              <div className="absolute top-6 right-6 space-y-2">
                <div className="bg-black/80 backdrop-blur-md rounded-lg px-3 py-2 border border-[#1A1A1A]">
                  <div className="flex items-center gap-2">
                    <Search className="w-3 h-3 text-green-400" />
                    <span className="text-xs text-white">SEO</span>
                  </div>
                </div>
                <div className="bg-black/80 backdrop-blur-md rounded-lg px-3 py-2 border border-[#1A1A1A]">
                  <div className="flex items-center gap-2">
                    <Zap className="w-3 h-3 text-yellow-400" />
                    <span className="text-xs text-white">Concise</span>
                  </div>
                </div>
              </div>

              {/* Bottom stats */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-black/80 backdrop-blur-md rounded-lg px-4 py-3 border border-[#1A1A1A]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Shield className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-white">
                        Enhanced & Secure
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-400">Real-time</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
