import React, { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../data/mockData';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface HeroSliderProps {
  onOpen3dModel?: (modelKey: 'catheter' | 'pipette' | 'surgical' | 'autoclave' | 'copper-t') => void;
  onOpenVideoModal?: (title: string, category: string) => void;
  onOpenRfqModal?: () => void;
}

const SLIDE_DURATION_MS = 6000;

export const HeroSlider: React.FC<HeroSliderProps> = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlideIndex((oldIndex) => (oldIndex + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section
      className="relative w-full mt-16 h-[68vh] sm:h-[78vh] lg:h-[86vh] min-h-[400px] max-h-[820px] overflow-hidden bg-slate-950 group/hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-Bleed Clean Hero Photography Slides */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = currentSlideIndex === index;
          return (
            <div
              key={`bg-slide-${slide.id}`}
              className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
                isActive
                  ? 'opacity-100 scale-100 z-10'
                  : 'opacity-0 scale-105 pointer-events-none z-0'
              }`}
            >
              <img
                src={slide.backgroundImage}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </div>
          );
        })}
      </div>

      {/* Subtle Edge Slide Navigation Arrows */}
      <button
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-white/80 hover:bg-white text-slate-800 shadow-md backdrop-blur-sm opacity-75 sm:opacity-0 group-hover/hero:opacity-100 transition-all duration-300 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-white/80 hover:bg-white text-slate-800 shadow-md backdrop-blur-sm opacity-75 sm:opacity-0 group-hover/hero:opacity-100 transition-all duration-300 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Minimal Bottom Dot Indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-black/25 backdrop-blur-xs">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = currentSlideIndex === index;
          return (
            <button
              key={`dot-${slide.id}`}
              onClick={() => setCurrentSlideIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive ? 'w-7 bg-white' : 'w-2 bg-white/60 hover:bg-white/90'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};
