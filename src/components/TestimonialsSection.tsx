"use client";

import { useEffect, useState } from "react";
import { Star, Quote, CheckCircle, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "PromptAI has revolutionized our workflow efficiency",
      author: "Sarah Chen",
      role: "AI Product Manager",
      company: "TechFlow",
      handle: "@sarahchen",
      verified: true,
      rating: 5,
      content:
        "Since implementing PromptAI, we've reduced our prompt engineering time by 70% and improved output quality significantly. The AI-powered enhancements are incredibly intuitive and save us hours of manual optimization.",
      avatar: "SC",
      featured: true,
    },
    {
      quote: "The best prompt enhancement tool I've ever used",
      author: "Marcus Rodriguez",
      role: "Senior Developer",
      company: "InnovateLabs",
      handle: "@marcusdev",
      verified: true,
      rating: 5,
      content:
        "PromptAI's intelligent suggestions have transformed how we approach AI interactions. The professional mode consistently delivers enterprise-grade prompts that get better results from our language models.",
      avatar: "MR",
      featured: false,
    },
    {
      quote: "Game-changing for content creation workflows",
      author: "Emily Watson",
      role: "Content Strategist",
      company: "CreativeAI",
      handle: "@emilywatson",
      verified: true,
      rating: 5,
      content:
        "The creative enhancement mode is phenomenal. It takes our basic content briefs and transforms them into detailed, actionable prompts that consistently produce high-quality content across all our campaigns.",
      avatar: "EW",
      featured: false,
    },
    {
      quote: "Incredible ROI on our AI investments",
      author: "David Kim",
      role: "CTO",
      company: "ScaleUp Inc",
      handle: "@davidkim_cto",
      verified: true,
      rating: 5,
      content:
        "PromptAI helped us optimize our AI costs by 40% while improving output quality. The SEO-optimized mode has been particularly valuable for our marketing automation workflows.",
      avatar: "DK",
      featured: true,
    },
    {
      quote: "Essential tool for any AI-powered business",
      author: "Lisa Thompson",
      role: "Head of Operations",
      company: "FutureWork",
      handle: "@lisathompson",
      verified: true,
      rating: 5,
      content:
        "The concise mode is perfect for our rapid prototyping needs. PromptAI consistently delivers clear, actionable prompts that our entire team can use effectively, regardless of their AI experience level.",
      avatar: "LT",
      featured: false,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex + 1 === testimonials.length ? 0 : prevIndex + 1
      );
    }, 6000);
    
    return () => clearInterval(interval);
  }, [testimonials.length, isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + 1 === testimonials.length ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="midday-section relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.05),transparent_50%)]"></div>
      </div>

      <div className="midday-container relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A0A0A] border border-[#1A1A1A] mb-6">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-gray-400">Customer Stories</span>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
              ))}
            </div>
          </div>
          
          <h2 className="midday-text-medium mb-6">
            <span className="bg-gradient-to-r from-gray-100 via-white to-gray-100 bg-clip-text text-transparent">
              Loved by developers
            </span>
          </h2>
          
          <p className="midday-text-body max-w-3xl mx-auto">
            Join thousands of developers and teams who have transformed their AI workflows with PromptAI. 
            See how our intelligent prompt enhancement is helping businesses achieve better results.
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="max-w-5xl mx-auto mb-16">
          <div 
            className="relative"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            {/* Featured Testimonial Card */}
            <div className="midday-card relative overflow-hidden min-h-[400px] flex flex-col justify-center">
              {/* Gradient border effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-[#1A1A1A] to-transparent opacity-50"></div>
              
              {/* Quote Icon */}
              <div className="absolute top-6 left-6 opacity-20">
                <Quote className="w-16 h-16 text-white" />
              </div>
              
              <div className="relative z-10 p-8 text-center">
                {/* Rating Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                {/* Main Quote */}
                <blockquote className="text-2xl md:text-3xl font-medium text-white leading-relaxed mb-8 max-w-4xl mx-auto">
                  `{testimonials[currentIndex].quote}`
                </blockquote>
                
                {/* Detailed Content */}
                <p className="midday-text-body max-w-3xl mx-auto mb-8 leading-relaxed">
                  {testimonials[currentIndex].content}
                </p>
                
                {/* Author Info */}
                <div className="flex items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#2A2A2A] flex items-center justify-center">
                    <span className="text-lg font-medium text-white">
                      {testimonials[currentIndex].avatar}
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg font-medium text-white">
                        {testimonials[currentIndex].author}
                      </span>
                      {testimonials[currentIndex].verified && (
                        <CheckCircle className="w-5 h-5 text-blue-400" />
                      )}
                    </div>
                    <p className="text-sm text-gray-400">
                      {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                    </p>
                    <p className="text-sm text-gray-500">
                      {testimonials[currentIndex].handle}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Featured Badge */}
              {testimonials[currentIndex].featured && (
                <div className="absolute top-6 right-6">
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-800/30">
                    <Sparkles className="w-3 h-3 text-yellow-400" />
                    <span className="text-xs text-yellow-400 font-medium">Featured</span>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prevTestimonial}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#2A2A2A] transition-all duration-200 group"
              >
                <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </button>
              
              {/* Pagination Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${
                      index === currentIndex
                        ? 'bg-white'
                        : 'bg-[#1A1A1A] hover:bg-[#2A2A2A]'
                    }`}
                  />
                ))}
              </div>
              
              <button
                onClick={nextTestimonial}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#2A2A2A] transition-all duration-200 group"
              >
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">10k+</div>
            <div className="midday-text-small">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">500k+</div>
            <div className="midday-text-small">Prompts Enhanced</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">98%</div>
            <div className="midday-text-small">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">40%</div>
            <div className="midday-text-small">Cost Reduction</div>
          </div>
        </div>
      </div>
    </section>
  );
}