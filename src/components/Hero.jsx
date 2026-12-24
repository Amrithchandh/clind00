import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import CustomButton from './ui/CustomButton';
import SectionBackdrop from './common/SectionBackdrop';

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
      className="relative pt-32 pb-24 sm:pt-36 sm:pb-28 lg:pt-44 lg:pb-32 bg-white overflow-hidden border-b border-slate-200/80"
    >
      <SectionBackdrop variant="hero" visible={isLoaded} />

      <div className="relative site-container w-full">
        <div className="max-w-5xl space-y-6 text-left">
            
          {/* Main Headline */}
          <div 
            className={`space-y-1.5 transform-gpu transition-all duration-500 ease-out delay-100 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <h1 className="font-display text-2xl sm:text-4xl lg:text-[36px] xl:text-[42px] font-black tracking-tight text-black leading-[1.14]">
              {siteData.hero.headlineLine1}
            </h1>
            <h1 className="font-display text-2xl sm:text-4xl lg:text-[36px] xl:text-[42px] font-black tracking-tight text-brand-600 leading-[1.14]">
              {siteData.hero.headlineLine2}
            </h1>
          </div>

          {/* Crisp green accent rule */}
          <div
            className={`w-12 h-[3px] bg-brand-600 rounded-full transform-gpu transition-all duration-500 ease-out delay-150 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          ></div>

          {/* Supporting Copy */}
          <p 
            className={`font-sans text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl transform-gpu transition-all duration-500 ease-out delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            {siteData.hero.description}
          </p>

          {/* CTAs */}
          <div 
            className={`flex flex-wrap items-center gap-4 pt-2 transform-gpu transition-all duration-500 ease-out delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <CustomButton
              variant="primary"
              size="lg"
              onClick={onOpenContact}
              icon={ArrowUpRight}
              className="group px-7 py-3.5 rounded-full bg-[#064e3b] hover:bg-[#043d2e] border-[#064e3b] font-ui font-bold shadow-sm"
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
              className="group px-6 py-3.5 rounded-full border-brand-800/40 hover:border-brand-800 font-ui font-semibold"
            >
              {siteData.hero.ctaSecondary}
            </CustomButton>
          </div>

        </div>
      </div>
    </section>
  );
}
