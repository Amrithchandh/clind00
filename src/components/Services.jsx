import React, { useState, useRef } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { siteData } from '../data/siteData';
import { usePointerSpotlight, useMicroShift } from '../utils/pointerEffects';
import FlowingLinesCanvas from './common/FlowingLinesCanvas';

function ServiceRow({ service, isExpanded, onToggle, onOpenContact }) {
  const spotlightRef = usePointerSpotlight();
  const actionRef = useMicroShift({ maxOffset: 3 });
  const panelId = `service-panel-${service.id}`;

  return (
    <div
      ref={spotlightRef}
      className="spotlight-card overflow-hidden rounded-xl px-3 -mx-3 sm:px-4 sm:-mx-4 py-6 sm:py-7 transition-colors duration-150 motion-reduce:transition-none group"
    >
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={panelId}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg"
      >
        <div>
          <h3 className={`font-heading text-lg sm:text-xl font-bold tracking-tight transition-colors motion-reduce:transition-none ${
            isExpanded ? 'text-brand-600' : 'text-slate-900 group-hover:text-petrol-800'
          }`}>
            {service.title}
          </h3>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            {service.tagline}
          </p>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-200 motion-reduce:transition-none ${
            isExpanded
              ? 'bg-petrol-900 text-white border-petrol-900 rotate-45'
              : 'border-slate-200 text-slate-400 group-hover:border-slate-400 group-hover:text-slate-900'
          }`}>
            <ArrowUpRight className="w-4 h-4 transition-transform motion-reduce:transition-none" />
          </div>
        </div>
      </button>

      {/* Expandable Details Container */}
      <div
        id={panelId}
        data-open={isExpanded}
        aria-hidden={!isExpanded}
        className="accordion-content"
      >
        <div className="accordion-inner">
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
                ref={actionRef}
                type="button"
                tabIndex={isExpanded ? 0 : -1}
                onClick={() => onOpenContact(service.title)}
                className="micro-shift inline-flex items-center gap-1.5 font-sans text-xs font-bold text-petrol-900 hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-md px-1 py-0.5"
              >
                <span>Ask about this solution</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services({ onOpenContact }) {
  const [expandedService, setExpandedService] = useState(0);
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] min-h-[calc(100svh-4rem)] flex flex-col justify-center py-12 sm:py-16 lg:py-20 relative overflow-hidden font-sans"
    >
      <FlowingLinesCanvas
        containerRef={sectionRef}
        centerRatio={0.52}
        spreadRatio={0.68}
        maxSpreadPx={420}
        minOpacity={0.05}
        maxOpacity={0.28}
        phaseOffset={2.8}
      />
      <div className="relative z-10 site-container">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Information */}
          <div className="lg:col-span-5 text-left space-y-4 sm:space-y-5">
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.65rem)] font-black tracking-tight text-black leading-[1.15]">
              SIMPLE DIGITAL TOOLS <br />
              <span className="font-display font-black text-brand-600">TO REPLACE PAPERWORK.</span>
            </h2>
            <div className="w-14 h-[3px] bg-brand-600 rounded-full" />

            <p className="font-sans text-slate-600 text-base sm:text-lg leading-relaxed">
              {siteData.services.description}
            </p>
          </div>

          {/* Right Column: Expandable Service List */}
          <div className="lg:col-span-7 divide-y divide-slate-200">
            {siteData.services.list.map((service, index) => (
              <ServiceRow
                key={service.id}
                service={service}
                isExpanded={expandedService === index}
                onToggle={() => setExpandedService(expandedService === index ? -1 : index)}
                onOpenContact={onOpenContact}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
