import React from 'react';
import { siteData } from '../data/siteData';

export default function AboutClarivens() {
  return (
    <section
      id="about"
      className="scroll-mt-16 py-10 sm:py-14 lg:py-16 relative font-sans"
    >
      <div className="relative site-container space-y-6 sm:space-y-8 text-left">

        {/* Section Heading */}
        <div className="space-y-3 sm:space-y-4">
          <h2 className="font-display text-[clamp(1.25rem,2.8vw,2.25rem)] font-black tracking-tight text-black leading-[1.16] max-w-3xl">
            DEPENDABLE SOFTWARE <br />
            <span className="font-display font-black text-brand-600">WITHOUT THE HEADACHE.</span>
          </h2>
          <div className="w-12 h-[3px] bg-brand-600 rounded-full" />
        </div>

        {/* Clean 3-Column Editorial Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 pt-6 border-t border-slate-200/80">
          {siteData.about.principles.map((p, idx) => (
            <div key={p.title} className="space-y-2.5">
              <div className="font-ui text-xs font-bold tracking-widest text-brand-600">
                0{idx + 1}
              </div>
              <h3 className="font-heading text-base sm:text-lg font-bold tracking-tight text-slate-900">
                {p.title}
              </h3>
              <p className="font-sans text-sm text-slate-600 leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
