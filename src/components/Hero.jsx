import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import CustomButton from './ui/CustomButton';

export default function Hero({ onOpenContact }) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 40);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section 
      id="hero" 
      className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28 bg-[#F8FAFC] overflow-hidden border-b border-slate-200/80"
    >
      {/* Subtle architectural backdrop */}
      <div 
        className={`absolute inset-0 bg-tech-grid pointer-events-none transition-opacity duration-700 ease-out ${
          isLoaded ? 'opacity-30' : 'opacity-0'
        }`}
      ></div>

      {/* Centered ambient glow */}
      <div 
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[22rem] bg-emerald-100/35 rounded-full blur-3xl pointer-events-none transition-opacity duration-700 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      ></div>

      <div className="relative site-container w-full">
        <div className="max-w-4xl mx-auto space-y-6 text-center">
            
          {/* Main Headline */}
          <div 
            className={`space-y-2 transform-gpu transition-all duration-500 ease-out delay-100 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[48px] xl:text-[54px] font-black tracking-tight text-black leading-[1.12]">
              {siteData.hero.headlineLine1}
            </h1>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[48px] xl:text-[54px] font-black tracking-tight text-brand-600 leading-[1.12]">
              {siteData.hero.headlineLine2}
            </h1>
          </div>

          {/* Supporting Copy */}
          <p 
            className={`font-sans text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto transform-gpu transition-all duration-500 ease-out delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            {siteData.hero.description}
          </p>

          {/* CTAs */}
          <div 
            className={`flex flex-wrap items-center justify-center gap-4 pt-2 transform-gpu transition-all duration-500 ease-out delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <CustomButton
              variant="primary"
              size="lg"
              onClick={onOpenContact}
              icon={ArrowRight}
              className="group px-7 py-3.5 font-ui font-bold shadow-sm"
            >
              {siteData.hero.ctaPrimary}
            </CustomButton>

            <CustomButton
              variant="secondary"
              size="lg"
              onClick={() => {
                const el = document.getElementById('services');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              icon={ArrowUpRight}
              className="group px-6 py-3.5 font-ui font-semibold"
            >
              {siteData.hero.ctaSecondary}
            </CustomButton>
          </div>

        </div>
      </div>
    </section>
  );
}
