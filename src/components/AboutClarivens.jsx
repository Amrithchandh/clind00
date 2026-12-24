import React from 'react';
import { siteData } from '../data/siteData';

export default function AboutClarivens() {
  return (
    <section
      id="about"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] min-h-[calc(100svh-4rem)] pt-10 pb-12 sm:pt-12 sm:pb-16 relative font-sans"
    >
      <div className="relative site-container space-y-6 sm:space-y-8 text-left">

        {/* Section Heading */}
        <div className="space-y-3">
          <h2 className="font-display text-[clamp(1.45rem,3vw,2.5rem)] font-black tracking-tight text-black leading-[1.15] max-w-4xl">
            DEPENDABLE SOFTWARE <br />
            <span className="font-display font-black text-brand-600">WITHOUT THE HEADACHE.</span>
          </h2>
          <div className="w-12 h-[3px] bg-brand-600 rounded-full" />
        </div>

        {/* Clean 3-Column Editorial Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 pt-6 border-t border-slate-200/80">
          {siteData.about.principles.map((p, idx) => (
            <div key={p.title} className="space-y-2.5 min-w-0">
              <div className="font-ui text-xs font-bold tracking-widest text-brand-600">
                0{idx + 1}
              </div>
              <h3 className="font-heading text-base sm:text-lg lg:text-xl font-bold tracking-tight text-slate-900 leading-snug">
                {p.title}
              </h3>
              <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
