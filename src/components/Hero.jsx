import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
      className="relative pt-32 pb-24 sm:pt-36 sm:pb-28 lg:pt-44 lg:pb-32 bg-white overflow-hidden border-b border-slate-200/80"
    >
      {/* Soft white-to-mint ambient washes */}
      <div
        className={`absolute -top-24 right-[-8%] w-[46rem] h-[34rem] bg-emerald-100/55 rounded-full blur-3xl pointer-events-none transition-opacity duration-700 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      ></div>
      <div
        className={`absolute -bottom-32 -left-24 w-[38rem] h-[28rem] bg-emerald-50/90 rounded-full blur-3xl pointer-events-none transition-opacity duration-700 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      ></div>

      {/* Subtle sweeping organic emerald curves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-700 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Top-left subtle sweeping arc */}
        <path
          d="M -40 155 Q 115 135 210 -20"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.22"
          strokeWidth="1.25"
        />

        {/* Bottom-right soft mint wave + thin parallel outline */}
        <path
          d="M 880 720 C 1070 675 1190 520 1460 500 L 1460 720 Z"
          fill="#d1fae5"
          fillOpacity="0.35"
        />
        <path
          d="M 835 720 C 1045 660 1175 480 1460 455"
          fill="none"
          stroke="#10b981"
          strokeOpacity="0.24"
          strokeWidth="1.25"
        />
      </svg>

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
