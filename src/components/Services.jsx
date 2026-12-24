import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Services({ onOpenContact }) {
  return (
    <section
      id="services"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24 relative font-sans"
    >
      <div className="relative site-container">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">

          {/* Left Column */}
          <div className="lg:col-span-5 text-left space-y-4 sm:space-y-5">
            <h2 className="font-display text-xl sm:text-3xl lg:text-[30px] xl:text-[34px] font-black tracking-tight text-black leading-[1.18]">
              SIMPLE DIGITAL TOOLS <br />
              <span className="font-display font-black text-brand-600">TO REPLACE PAPERWORK.</span>
            </h2>

            <div className="w-12 h-[3px] bg-brand-600 rounded-full" />

            <p className="font-sans text-slate-600 text-base leading-relaxed max-w-md">
              {siteData.services.description}
            </p>
          </div>

          {/* Right Column: Static Service List */}
          <div className="lg:col-span-7 bg-white/95 rounded-2xl border border-slate-200/90 divide-y divide-slate-200/90 px-4 sm:px-8 shadow-sm">
            {siteData.services.list.map((service, index) => (
              <div key={service.id} className="py-6 sm:py-7 text-left space-y-3.5 sm:space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                  <div className="space-y-1">
                    <div className="font-ui text-xs font-bold tracking-widest text-brand-600">
                      0{index + 1}
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                      {service.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm font-medium text-slate-500">
                      {service.tagline}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenContact(service.title)}
                    className="inline-flex items-center gap-1.5 font-ui text-xs font-bold text-brand-700 hover:text-brand-900 whitespace-nowrap pt-1 transition-colors"
                  >
                    <span>Ask about this</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="font-sans text-sm text-slate-600 leading-relaxed">
                  {service.desc}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-1 font-sans">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-600 flex-shrink-0 mt-1.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
