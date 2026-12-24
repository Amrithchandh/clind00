import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import CustomButton from './ui/CustomButton';
import FlowingLinesCanvas from './common/FlowingLinesCanvas';

export default function Hero({ onOpenContact }) {
  const heroRef = useRef(null);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative overflow-hidden scroll-mt-16 min-h-screen min-h-[100svh] flex items-center py-20 sm:py-24"
    >
      <FlowingLinesCanvas containerRef={heroRef} />
      <div className="relative z-10 site-container w-full">
        <div className="max-w-5xl space-y-6 sm:space-y-8 text-left">

          {/* Main Headline */}
          <div className="space-y-2">
            <h1 className="font-display text-[clamp(1.65rem,4.5vw,3.5rem)] font-black tracking-tight text-black leading-[1.12] break-words">
              {siteData.hero.headlineLine1}
            </h1>
            <h1 className="font-display text-[clamp(1.65rem,4.5vw,3.5rem)] font-black tracking-tight text-brand-600 leading-[1.12] break-words">
              {siteData.hero.headlineLine2}
            </h1>
          </div>

          {/* Crisp green accent rule */}
          <div className="w-14 h-[3px] bg-brand-600 rounded-full" />

          {/* Supporting Copy */}
          <p className="font-sans text-base sm:text-lg lg:text-xl text-slate-600 font-normal leading-relaxed max-w-3xl">
            {siteData.hero.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <CustomButton
              variant="emerald"
              size="lg"
              pill
              onClick={onOpenContact}
              icon={ArrowUpRight}
              className="group font-bold w-full sm:w-auto"
            >
              {siteData.hero.ctaPrimary}
            </CustomButton>

            <CustomButton
              variant="secondary"
              size="lg"
              pill
              onClick={() => {
                const el = document.getElementById('services');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              icon={ArrowUpRight}
              className="group px-6 border-brand-800/40 hover:border-brand-800 font-semibold w-full sm:w-auto"
            >
              {siteData.hero.ctaSecondary}
            </CustomButton>
          </div>

        </div>
      </div>
    </section>
  );
}
