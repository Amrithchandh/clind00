import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import CustomButton from './ui/CustomButton';

export default function Hero({ onOpenContact }) {
  return (
    <section
      id="hero"
      className="relative scroll-mt-20 min-h-[540px] sm:min-h-[620px] lg:min-h-[700px] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="relative site-container w-full">
        <div className="space-y-5 sm:space-y-6 text-left">

          {/* Main Headline */}
          <div className="space-y-1.5">
            <h1 className="font-display text-[20px] min-[380px]:text-[23px] sm:text-3xl md:text-[32px] lg:text-[34px] xl:text-[40px] font-black tracking-tight text-black leading-[1.18] break-words">
              {siteData.hero.headlineLine1}
            </h1>
            <h1 className="font-display text-[20px] min-[380px]:text-[23px] sm:text-3xl md:text-[32px] lg:text-[34px] xl:text-[40px] font-black tracking-tight text-brand-600 leading-[1.18] break-words">
              {siteData.hero.headlineLine2}
            </h1>
          </div>

          {/* Crisp green accent rule */}
          <div className="w-12 h-[3px] bg-brand-600 rounded-full" />

          {/* Supporting Copy */}
          <p className="font-sans text-sm sm:text-base md:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl">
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
              className="group font-bold"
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
              className="group px-6 border-brand-800/40 hover:border-brand-800 font-semibold"
            >
              {siteData.hero.ctaSecondary}
            </CustomButton>
          </div>

        </div>
      </div>
    </section>
  );
}
