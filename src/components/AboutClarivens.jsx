import React from 'react';
import { siteData } from '../data/siteData';
import ScrollReveal from './common/ScrollReveal';
import SectionBackdrop from './common/SectionBackdrop';

export default function AboutClarivens() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200/80 relative overflow-hidden font-sans"
    >
      <SectionBackdrop variant="lightA" />
      <div className="relative site-container space-y-10 sm:space-y-12 text-left">

        {/* Section Heading */}
        <ScrollReveal direction="up" delay={0}>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-black leading-[1.15] max-w-3xl">
            DEPENDABLE SOFTWARE <br />
            <span className="font-display font-black text-brand-600">WITHOUT THE HEADACHE.</span>
          </h2>
        </ScrollReveal>

        {/* Clean 3-Column Editorial Pillars */}
        <ScrollReveal direction="up" delay={120}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-8 border-t border-slate-200">
            {siteData.about.principles.map((p, idx) => (
              <div key={p.title} className="space-y-2.5">
                <div className="font-sans text-xs font-bold tracking-widest text-brand-600">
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
        </ScrollReveal>

      </div>
    </section>
  );
}
