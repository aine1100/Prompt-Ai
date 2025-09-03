"use client";

import { useState } from 'react';
import { Sparkles, Send, Bot, User, Zap, ArrowRight } from 'lucide-react';
import { enhancePrompt, type EnhancementMode } from '@/lib/enhance';
import LoadingSpinner from '@/components/LoadingSpinner';
import CopyButton from '@/components/CopyButton';

export default function PromptEnhancer() {
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState<EnhancementMode>('professional');
  const [enhancedPrompt, setEnhancedPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEnhance = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt to enhance.');
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      const enhanced = await enhancePrompt(prompt, mode);
      setEnhancedPrompt(enhanced);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while enhancing the prompt.');
    } finally {
      setIsLoading(false);
    }
  };

  const modeOptions = [
    { value: 'professional', label: 'Professional', icon: '💼' },
    { value: 'creative', label: 'Creative', icon: '🎨' },
    { value: 'seo', label: 'SEO Optimized', icon: '🚀' },
    { value: 'concise', label: 'Concise', icon: '⚡' },
  ];

  return (
    <section id="enhancer" className="midday-section relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_49%,rgba(255,255,255,0.03)_50%,transparent_51%)] bg-[length:20px_20px]"></div>
      </div>

      <div className="midday-container relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A0A0A] border border-[#1A1A1A] mb-6">
            <Bot className="w-4 h-4 text-white" />
            <span className="text-sm text-gray-400">AI Assistant</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          
          <h2 className="midday-text-medium mb-6 relative">
            <span className="bg-gradient-to-r from-gray-100 via-white to-gray-100 bg-clip-text text-transparent">
              Assistant
            </span>
          </h2>
          
          <p className="midday-text-body max-w-3xl mx-auto mb-8">
            Ask PromptAI anything and get tailored insights into your prompt enhancement. Understand your biggest 
            opportunities and improvements to get a better grasp on your AI workflows to help you cut costs, 
            find opportunities and build a longer runway.
          </p>
          
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#1A1A1A]">
              <span className="midday-text-small">Powered by</span>
              <span className="text-white font-medium">OpenAI</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#1A1A1A]">
              <Zap className="w-3 h-3 text-yellow-400" />
              <span className="text-xs text-gray-400">GPT-4</span>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Modern Chat Interface */}
          <div className="relative">
            {/* Chat Container */}
            <div className="midday-card mb-8 min-h-[500px] flex flex-col relative overflow-hidden">
              {/* Gradient border effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-[#1A1A1A] to-transparent opacity-50"></div>
              
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#1A1A1A] relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#2A2A2A] flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="text-white font-medium">PromptAI Assistant</span>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-xs text-gray-400">Online</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="px-2 py-1 rounded-md bg-[#0A0A0A] border border-[#1A1A1A]">
                    <span className="text-xs text-gray-400">v1.0</span>
                  </div>
                </div>
              </div>
              
              {/* Chat Content */}
              <div className="flex-1 p-6 flex flex-col justify-center relative z-10">
                {!enhancedPrompt && !isLoading && (
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#2A2A2A] flex items-center justify-center mx-auto">
                      <Sparkles className="w-8 h-8 text-white animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-medium text-white mb-3">
                        Hello, how can I help you today?
                      </h3>
                      <p className="midday-text-body max-w-md mx-auto">
                        Enter your prompt below and I&apos;ll enhance it with advanced AI techniques for better results.
                      </p>
                    </div>
                    
                    {/* Quick Start Examples */}
                    <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto mt-8">
                      {[
                        "Write a marketing email...",
                        "Create a Python function...",
                        "Explain complex concepts...",
                        "Design user interfaces..."
                      ].map((example, index) => (
                        <button
                          key={index}
                          onClick={() => setPrompt(example)}
                          className="px-3 py-2 rounded-lg bg-[#0A0A0A] border border-[#1A1A1A] text-sm text-gray-400 hover:text-white hover:border-[#2A2A2A] transition-all duration-200"
                        >
                          {example}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                {isLoading && (
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#2A2A2A] flex items-center justify-center mx-auto">
                      <LoadingSpinner />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-white mb-2">
                        Enhancing your prompt...
                      </h3>
                      <p className="midday-text-body">
                        Applying advanced AI techniques for optimal results
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                )}
                
                {enhancedPrompt && (
                  <div className="space-y-6">
                    {/* Original Prompt */}
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center flex-shrink-0 mt-1">
                        <User className="w-4 h-4 text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <div className="mb-2">
                          <span className="text-sm font-medium text-gray-400">Your Prompt</span>
                        </div>
                        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl p-4">
                          <p className="text-gray-300 text-sm leading-relaxed">
                            {prompt}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Enhancement Arrow */}
                    <div className="flex justify-center">
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#1A1A1A]">
                        <Sparkles className="w-3 h-3 text-white" />
                        <ArrowRight className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-400">Enhanced</span>
                      </div>
                    </div>

                    {/* Enhanced Result */}
                    <div className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#2A2A2A] flex items-center justify-center flex-shrink-0 mt-1">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="mb-2 flex items-center gap-2">
                          <span className="text-sm font-medium text-white">Enhanced Result</span>
                          <div className="px-2 py-0.5 rounded-md bg-green-900/20 border border-green-800/30">
                            <span className="text-xs text-green-400 capitalize">{mode}</span>
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-[#0A0A0A] via-[#0F0F0F] to-[#0A0A0A] border border-[#1A1A1A] rounded-xl p-6 relative overflow-hidden">
                          {/* Subtle glow effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-50 rounded-xl"></div>
                          <p className="text-white whitespace-pre-wrap leading-relaxed relative z-10">
                            {enhancedPrompt}
                          </p>
                        </div>
                        <div className="flex justify-between items-center mt-3">
                          <div className="midday-text-small flex items-center gap-4">
                            <span>{enhancedPrompt.length} characters</span>
                            <span className="text-green-400">✓ Enhanced</span>
                          </div>
                          <CopyButton text={enhancedPrompt} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Modern Input Area */}
            <div className="midday-card relative overflow-hidden">
              {/* Subtle gradient border */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-[#1A1A1A] to-transparent opacity-50"></div>
              
              <div className="relative z-10 p-6">
                {/* Enhancement Mode Selector */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Enhancement Mode
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {modeOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setMode(option.value as EnhancementMode)}
                        className={`p-3 rounded-xl border transition-all duration-200 ${
                          mode === option.value
                            ? 'bg-white/5 border-white/20 text-white'
                            : 'bg-[#0A0A0A] border-[#1A1A1A] text-gray-400 hover:text-white hover:border-[#2A2A2A]'
                        }`}
                      >
                        <div className="text-lg mb-1">{option.icon}</div>
                        <div className="text-sm font-medium">{option.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Input Area */}
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Describe what you want to achieve, and I'll help you craft the perfect prompt..."
                      className="w-full min-h-[120px] bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#2A2A2A] transition-colors resize-none"
                      maxLength={2000}
                    />
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-gray-500">
                        {prompt.length}/2000 characters
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col justify-end">
                    <button
                      onClick={handleEnhance}
                      disabled={isLoading || !prompt.trim()}
                      className="midday-btn-primary h-12 px-6 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      {isLoading ? (
                        <>
                          <LoadingSpinner className="w-4 h-4" />
                          Enhancing...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          Enhance
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="mt-4 p-4 bg-red-900/20 border border-red-800/30 rounded-xl">
                    <p className="text-red-400 text-sm">{error}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}