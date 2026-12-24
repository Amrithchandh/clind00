import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import { usePointerSpotlight, useMicroShift } from '../utils/pointerEffects';
import FlowingLinesCanvas from './common/FlowingLinesCanvas';

function SectorCard({ sector, spanTabletFull, onOpenContact }) {
  const spotlightRef = usePointerSpotlight();
  const actionRef = useMicroShift({ maxOffset: 3 });

  return (
    <div
      ref={spotlightRef}
      className={`spotlight-card overflow-hidden bg-white/95 rounded-2xl border border-slate-200/90 hover:border-brand-600/35 p-6 sm:p-8 flex flex-col justify-between text-left h-full shadow-sm hover:shadow-md transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none ${spanTabletFull ? 'md:col-span-2 lg:col-span-1' : ''}`}
    >
      <div>
        <h3 className="font-heading text-lg sm:text-xl lg:text-[22px] font-bold tracking-tight text-slate-900 mb-2.5 lg:min-h-[3.5rem]">
          {sector.title}
        </h3>
        <p className="font-sans text-sm text-slate-600 mb-5 leading-relaxed">
          {sector.subtitle}
        </p>

        {/* Core Practical Capabilities */}
        <ul className="space-y-3 pt-5 border-t border-slate-200/80 mb-6">
          {sector.capabilities.map((cap) => (
            <li key={cap.title} className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-600 flex-shrink-0 mt-2" />
              <span className="font-ui text-sm sm:text-[15px] font-bold text-slate-900">
                {cap.title}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Action */}
      <div className="pt-5 border-t border-slate-200/80">
        <button
          ref={actionRef}
          type="button"
          onClick={() => onOpenContact(sector.title)}
          className="micro-shift inline-flex items-center gap-1.5 font-ui text-xs font-bold text-brand-700 hover:text-brand-900 transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-md px-1 py-0.5"
        >
          <span>Discuss a solution for this field</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export default function PrioritySectors({ onOpenContact }) {
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] min-h-[calc(100svh-4rem)] flex flex-col justify-center py-12 sm:py-16 lg:py-20 relative overflow-hidden font-sans"
    >
      <FlowingLinesCanvas
        containerRef={sectionRef}
        centerRatio={0.52}
        spreadRatio={0.68}
        maxSpreadPx={420}
        minOpacity={0.05}
        maxOpacity={0.28}
        phaseOffset={4.2}
      />
      <div className="relative z-10 site-container">

        {/* Section Header */}
        <div className="mb-8 sm:mb-10 text-left max-w-3xl space-y-3.5">
          <h2 className="font-display text-[clamp(1.5rem,3.2vw,2.75rem)] font-black tracking-tight text-black leading-[1.15]">
            PRACTICAL SOLUTIONS FOR <br className="hidden sm:inline" />
            <span className="font-display font-black text-brand-600">GROWING BUSINESSES.</span>
          </h2>
          <div className="w-14 h-[3px] bg-brand-600 rounded-full" />
        </div>

        {/* Priority Sectors Grid: 3 Industry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {siteData.prioritySectors.sectors.map((sector, idx) => (
            <SectorCard
              key={sector.id}
              sector={sector}
              spanTabletFull={idx === 2}
              onOpenContact={onOpenContact}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
