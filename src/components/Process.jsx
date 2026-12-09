import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { siteData } from '../data/siteData';
import ScrollReveal from './common/ScrollReveal';

export default function Process() {
  const [selectedPhase, setSelectedPhase] = useState(0);

  return (
    <section 
      id="process" 
      className="py-14 sm:py-16 lg:py-20 bg-[#0d2226] text-white relative overflow-hidden border-b border-petrol-800 font-sans"
    >
      <div className="absolute inset-0 bg-tech-grid-dark opacity-20 pointer-events-none"></div>

      <div className="relative site-container">
        
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12 text-left">
            <div className="lg:col-span-7 space-y-3">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                A SIMPLE, TRANSPARENT <br className="hidden sm:inline" />
                <span className="text-brand-400">3-STEP PROCESS.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed">
                {siteData.process.description}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* 3-Step Interactive Process Grid */}
        <ScrollReveal direction="up" delay={150}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {siteData.process.phases.map((phase, idx) => {
              const isSelected = selectedPhase === idx;

              return (
                <div
                  key={phase.title}
                  onClick={() => setSelectedPhase(idx)}
                  className={`cursor-pointer rounded-2xl p-7 border transition-all text-left flex flex-col justify-between ${
                    isSelected
                      ? 'bg-petrol-800 border-brand-400 shadow-xl ring-1 ring-brand-400/40 translate-y-[-2px]'
                      : 'bg-petrol-950/70 border-petrol-800/80 hover:bg-petrol-800/40 hover:border-petrol-700'
                  }`}
                >
                  <div>
                    <div className="mb-4">
                      <span className="font-sans text-xs font-bold text-brand-400 uppercase tracking-wider">
                        Step {phase.step}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-bold tracking-tight text-white mb-2">
                      {phase.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                      {phase.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-petrol-800 space-y-2">
                    <div className="font-sans text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      What you get:
                    </div>
                    {phase.deliverables.map((d) => (
                      <div key={d} className="flex items-center gap-2 text-xs text-brand-200 font-sans">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
