import React, { useRef } from 'react';
import { siteData } from '../data/siteData';
import FlowingLinesCanvas from './common/FlowingLinesCanvas';

export default function AboutClarivens() {
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] min-h-[calc(100svh-4rem)] flex flex-col justify-center py-12 sm:py-16 lg:py-20 relative overflow-hidden font-sans"
    >
      <FlowingLinesCanvas
        containerRef={sectionRef}
        centerRatio={0.55}
        spreadRatio={0.62}
        maxSpreadPx={380}
        minOpacity={0.07}
        maxOpacity={0.32}
        phaseOffset={1.4}
      />
      <div className="relative z-10 site-container space-y-8 sm:space-y-12 text-left">

        {/* Section Heading */}
        <div className="space-y-4">
          <h2 className="font-display text-[clamp(1.6rem,3.6vw,3rem)] font-black tracking-tight text-black leading-[1.14] max-w-4xl">
            DEPENDABLE SOFTWARE <br />
            <span className="font-display font-black text-brand-600">WITHOUT THE HEADACHE.</span>
          </h2>
          <div className="w-14 h-[3px] bg-brand-600 rounded-full" />
        </div>

        {/* Clean 3-Column Editorial Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-8 sm:pt-10 border-t border-slate-200/80">
          {siteData.about.principles.map((p, idx) => (
            <div key={p.title} className="space-y-3 sm:space-y-4 min-w-0">
              <div className="font-ui text-xs sm:text-sm font-bold tracking-widest text-brand-600">
                0{idx + 1}
              </div>
              <h3 className="font-heading text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-slate-900 leading-snug">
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
