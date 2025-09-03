"use client";

import { Edit3, Settings, Sparkles, Copy } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      icon: Edit3,
      title: "Write your prompt",
      description: "Enter any prompt you want to enhance - from simple ideas to complex instructions.",
      step: "01"
    },
    {
      icon: Settings,
      title: "Choose your style",
      description: "Select from Professional, Creative, SEO Optimized, or Concise enhancement modes.",
      step: "02"
    },
    {
      icon: Sparkles,
      title: "AI enhancement",
      description: "Our AI analyzes and transforms your prompt using advanced language models.",
      step: "03"
    },
    {
      icon: Copy,
      title: "Copy & use",
      description: "Get your enhanced prompt instantly and use it with any AI tool or platform.",
      step: "04"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How it works
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Transform your prompts in four simple steps. No signup required, no learning curve.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-8">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <step.icon className="w-8 h-8 text-black" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#2A2A2A] rounded-full flex items-center justify-center text-sm font-bold text-gray-400">
                  {step.step}
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-[#2A2A2A] -translate-y-1/2" />
                )}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}