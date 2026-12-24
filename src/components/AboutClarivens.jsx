import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { siteData } from '../data/siteData';
import ScrollReveal from './common/ScrollReveal';

export default function AboutClarivens() {
  return (
    <section 
      id="about" 
      className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-200/80 relative overflow-hidden font-sans"
    >
      <div className="site-container">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Narrative & Mission */}
          <ScrollReveal direction="up" delay={0} className="lg:col-span-5 text-left space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              DEPENDABLE SOFTWARE <br />
              <span className="font-displayGreen font-black text-brand-600">WITHOUT THE HEADACHE.</span>
            </h2>
            <p className="font-sans text-slate-600 text-base sm:text-lg leading-relaxed pt-1">
              {siteData.about.copy}
            </p>
          </ScrollReveal>

          {/* Right Column: Core Operational Principles */}
          <ScrollReveal direction="up" delay={150} className="lg:col-span-7 text-left">
            <div className="space-y-3.5">
              {siteData.about.principles.map((p) => (
                <div key={p.title} className="p-4 sm:p-5 rounded-xl border border-slate-200/80 bg-slate-50/60 hover:bg-slate-50 transition-colors">
                  <div className="font-heading text-sm sm:text-base font-bold tracking-tight text-slate-900 mb-1 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-600 flex-shrink-0" />
                    <span>{p.title}</span>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
