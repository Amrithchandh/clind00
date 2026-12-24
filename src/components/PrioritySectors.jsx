import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function PrioritySectors({ onOpenContact }) {
  return (
    <section
      id="solutions"
      className="py-16 sm:py-20 lg:py-24 relative font-sans"
    >
      <div className="relative site-container">

        {/* Section Header */}
        <div className="mb-10 sm:mb-12 text-left max-w-3xl space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-black leading-[1.15]">
            PRACTICAL SOLUTIONS FOR <br className="hidden sm:inline" />
            <span className="font-display font-black text-brand-600">GROWING BUSINESSES.</span>
          </h2>
          <div className="w-12 h-[3px] bg-brand-600 rounded-full" />
        </div>

        {/* Priority Sectors Grid: 3 Industry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {siteData.prioritySectors.sectors.map((sector) => (
            <div
              key={sector.id}
              className="bg-white/90 backdrop-blur-sm rounded-2xl border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between text-left h-full shadow-2xs"
            >
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mb-2">
                  {sector.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
                  {sector.subtitle}
                </p>

                {/* Core Practical Capabilities */}
                <div className="space-y-4 pt-5 border-t border-slate-200/80 mb-6">
                  {sector.capabilities.map((cap) => (
                    <div key={cap.title} className="space-y-0.5">
                      <div className="font-ui text-xs sm:text-sm font-bold text-slate-900">
                        {cap.title}
                      </div>
                      <p className="font-sans text-slate-600 leading-relaxed text-xs">
                        {cap.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="pt-4 border-t border-slate-200/80">
                <button
                  type="button"
                  onClick={() => onOpenContact(sector.title)}
                  className="inline-flex items-center gap-1.5 font-ui text-xs font-bold text-brand-700 hover:text-brand-900 transition-colors"
                >
                  <span>Discuss a solution for this field</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
