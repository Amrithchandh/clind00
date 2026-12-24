import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function PrioritySectors({ onOpenContact }) {
  return (
    <section
      id="solutions"
      className="relative flex-1 min-h-screen min-h-[100svh] pt-24 pb-14 sm:pt-28 sm:pb-16 font-sans"
    >
      <div className="relative site-container">

        {/* Section Header */}
        <div className="mb-6 sm:mb-8 text-left max-w-4xl space-y-3.5">
          <h2 className="font-display text-[clamp(1.25rem,2.8vw,2.5rem)] font-black tracking-tight text-black leading-[1.16]">
            PRACTICAL SOLUTIONS FOR <br className="hidden sm:inline" />
            <span className="font-display font-black text-brand-600">GROWING BUSINESSES.</span>
          </h2>
          <div className="w-12 h-[3px] bg-brand-600 rounded-full" />
        </div>

        {/* Priority Sectors Grid: 3 Industry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {siteData.prioritySectors.sectors.map((sector, idx) => (
            <div
              key={sector.id}
              className="bg-white/95 rounded-2xl border border-slate-200/90 hover:border-brand-500/40 p-6 sm:p-7 flex flex-col justify-between text-left h-full shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div>
                <div className="font-ui text-xs font-bold tracking-[0.2em] text-brand-600 mb-2">
                  0{idx + 1}
                </div>
                <h3 className="font-heading text-lg sm:text-xl xl:text-[22px] font-bold tracking-tight text-slate-900 mb-2 lg:min-h-[3.25rem]">
                  {sector.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-600 mb-5 leading-relaxed">
                  {sector.subtitle}
                </p>

                {/* Core Practical Capabilities */}
                <ul className="space-y-3 pt-4 border-t border-slate-200/80 mb-5">
                  {sector.capabilities.map((cap) => (
                    <li key={cap.title} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-600 flex-shrink-0 mt-1.5" />
                      <span className="font-ui text-xs sm:text-sm font-bold text-slate-900">
                        {cap.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Action */}
              <div className="pt-4 border-t border-slate-200/80">
                <button
                  type="button"
                  onClick={() => onOpenContact(sector.title)}
                  className="group inline-flex items-center gap-1.5 font-ui text-xs sm:text-sm font-bold text-brand-700 hover:text-brand-900 transition-colors"
                >
                  <span>Discuss a solution for this field</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
