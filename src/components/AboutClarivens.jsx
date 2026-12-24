import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import CustomButton from './ui/CustomButton';

export default function AboutClarivens({ onOpenContact, onNavigate }) {
  return (
    <section
      id="about"
      className="relative flex-1 min-h-screen min-h-[100svh] pt-24 pb-14 sm:pt-28 sm:pb-16 font-sans"
    >
      <div className="relative site-container space-y-8 sm:space-y-10 text-left">

        {/* Section Heading */}
        <div className="space-y-3.5">
          <h2 className="font-display text-[clamp(1.25rem,2.8vw,2.5rem)] font-black tracking-tight text-black leading-[1.16] max-w-4xl">
            DEPENDABLE SOFTWARE <br />
            <span className="font-display font-black text-brand-600">WITHOUT THE HEADACHE.</span>
          </h2>
          <div className="w-12 h-[3px] bg-brand-600 rounded-full" />
        </div>

        {/* Clean 3-Column Editorial Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-slate-200/80 pt-8 border-t border-slate-200/80">
          {siteData.about.principles.map((p, idx) => (
            <div
              key={p.title}
              className={`space-y-3 ${
                idx === 0
                  ? 'lg:pr-8'
                  : idx === 1
                    ? 'lg:px-8'
                    : 'lg:pl-8'
              }`}
            >
              <div className="font-ui text-xs font-bold tracking-[0.2em] text-brand-600">
                0{idx + 1}
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight text-slate-950">
                {p.title}
              </h3>
              <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>

        {/* Action Strip */}
        <div className="pt-8 border-t border-slate-200/80 flex flex-wrap items-center gap-4">
          <CustomButton
            variant="emerald"
            size="md"
            pill
            onClick={onOpenContact}
            icon={ArrowUpRight}
            className="group font-bold"
          >
            Start a Conversation
          </CustomButton>

          {onNavigate && (
            <CustomButton
              variant="secondary"
              size="md"
              pill
              onClick={() => onNavigate('services')}
              icon={ArrowUpRight}
              className="group border-brand-800/40 hover:border-brand-800 font-semibold"
            >
              Explore What We Do
            </CustomButton>
          )}
        </div>

      </div>
    </section>
  );
}
