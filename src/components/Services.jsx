import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Services({ onOpenContact }) {
  const [expandedService, setExpandedService] = useState(0);

  return (
    <section
      id="services"
      className="scroll-mt-20 min-h-[540px] sm:min-h-[620px] lg:min-h-[700px] flex items-center py-16 sm:py-20 relative font-sans"
    >
      <div className="relative site-container">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Information */}
          <div className="lg:col-span-5 text-left space-y-5 sm:space-y-6">
            <h2 className="font-display text-xl sm:text-3xl lg:text-[30px] xl:text-[34px] font-black tracking-tight text-black leading-[1.18]">
              SIMPLE DIGITAL TOOLS <br />
              <span className="font-display font-black text-brand-600">TO REPLACE PAPERWORK.</span>
            </h2>

            <p className="font-sans text-slate-600 text-base leading-relaxed">
              {siteData.services.description}
            </p>
          </div>

          {/* Right Column: Expandable Service List */}
          <div className="lg:col-span-7 divide-y divide-slate-200">
            {siteData.services.list.map((service, index) => {
              const isExpanded = expandedService === index;

              return (
                <div
                  key={service.id}
                  className="py-5 transition-colors group cursor-pointer"
                  onClick={() => setExpandedService(isExpanded ? -1 : index)}
                >
                  <div className="flex items-center justify-between gap-4 text-left">
                    <div>
                      <h3 className={`font-heading text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                        isExpanded ? 'text-brand-600' : 'text-slate-900 group-hover:text-petrol-800'
                      }`}>
                        {service.title}
                      </h3>
                      <p className="font-sans text-xs text-slate-500 mt-0.5">
                        {service.tagline}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                        isExpanded
                          ? 'bg-petrol-900 text-white border-petrol-900 rotate-45'
                          : 'border-slate-200 text-slate-400 group-hover:border-slate-400 group-hover:text-slate-900'
                      }`}>
                        <ArrowUpRight className="w-4 h-4 transition-transform" />
                      </div>
                    </div>
                  </div>

                  {/* Expandable Details Container */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-200/70 text-left space-y-4">
                      <p className="font-sans text-sm text-slate-600 leading-relaxed">
                        {service.desc}
                      </p>

                      {/* Benefits Checklist */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-sans">
                        {service.benefits.map((b) => (
                          <div key={b} className="flex items-center gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200/70">
                        <span className="font-sans text-xs font-semibold text-brand-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                          {service.outcome}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenContact(service.title);
                          }}
                          className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-petrol-900 hover:text-brand-600"
                        >
                          <span>Ask about this solution</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
