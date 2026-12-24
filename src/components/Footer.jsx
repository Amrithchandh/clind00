import React from 'react';
import { ArrowUp, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { siteData } from '../data/siteData';
import { LogoMark } from './Navbar';

const LinkedinIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.77v8.37H6.46V10.9M7.84 6.88a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24Z"/>
  </svg>
);

const InstagramIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export default function Footer({ onNavigate, onOpenContact }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href.replace('#', ''));
    }
  };

  return (
    <footer className="text-white relative font-sans">
      <div className="relative site-container pt-8 pb-6 border-t border-petrol-800/70">
        
        {/* Upper Footer: Brand & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-6 border-b border-petrol-800/80 items-start">
          
          <div className="md:col-span-6 space-y-4 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm">
                <LogoMark className="w-8 h-8" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-lg tracking-tight text-white">
                  {siteData.brand.name}
                </span>
                <span className="block font-sans text-[10px] font-bold tracking-[0.2em] text-brand-400 uppercase -mt-0.5">
                  {siteData.brand.subtitle}
                </span>
              </div>
            </div>

            <p className="font-sans text-slate-400 text-sm max-w-md leading-relaxed">
              {siteData.brand.mission}
            </p>
          </div>

          <div className="md:col-span-6 flex flex-col sm:flex-row sm:items-center sm:justify-end gap-4 text-left sm:text-right">
            <div>
              <div className="font-ui text-xs font-bold text-slate-400 uppercase tracking-wider">
                Headquarters &amp; Reach
              </div>
              <div className="text-sm font-sans text-slate-200 mt-0.5">
                {siteData.brand.location}
              </div>
            </div>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-xl bg-petrol-900 border border-petrol-800 hover:border-brand-400 flex items-center justify-center text-brand-400 hover:text-white transition-all shadow-sm group"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>

        {/* Middle Footer: Categorized Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 py-6 sm:py-8 border-b border-petrol-800/80 text-left">
          
          <div>
            <div className="font-ui text-xs font-bold tracking-wider text-brand-400 uppercase mb-4">
              Navigation
            </div>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium font-sans">
              {siteData.navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-ui text-xs font-bold tracking-wider text-brand-400 uppercase mb-4">
              Who We Help
            </div>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium font-sans">
              <li>
                <a href="#solutions" onClick={(e) => handleNavClick(e, '#solutions')} className="hover:text-white transition-colors">
                  Schools &amp; Colleges
                </a>
              </li>
              <li>
                <a href="#solutions" onClick={(e) => handleNavClick(e, '#solutions')} className="hover:text-white transition-colors">
                  Workshops &amp; Service Centers
                </a>
              </li>
              <li>
                <a href="#solutions" onClick={(e) => handleNavClick(e, '#solutions')} className="hover:text-white transition-colors">
                  Growing Businesses
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-ui text-xs font-bold tracking-wider text-brand-400 uppercase mb-4">
              What We Do
            </div>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium font-sans">
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-white transition-colors">
                  Custom Web Applications
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-white transition-colors">
                  Staff &amp; Client Portals
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="hover:text-white transition-colors">
                  Workflow Automation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-ui text-xs font-bold tracking-wider text-brand-400 uppercase mb-4">
              Connect
            </div>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium font-sans">
              <li>
                <a 
                  href={`mailto:${siteData.brand.email}`} 
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                  <span>{siteData.brand.email}</span>
                </a>
              </li>
              <li>
                <a 
                  href={`tel:${siteData.brand.phoneRaw}`} 
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                  <span>{siteData.brand.phone}</span>
                </a>
              </li>
              <li>
                <a 
                  href={siteData.brand.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-brand-400" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a 
                  href={siteData.brand.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-brand-400" />
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <button 
                  onClick={onOpenContact} 
                  className="inline-flex items-center gap-1.5 hover:text-brand-300 transition-colors text-left"
                >
                  <span>Get in Touch ↗</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Footer: Copyright & Metadata */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium font-sans text-center sm:text-left">
          <div>
            © 2026 {siteData.brand.name} {siteData.brand.subtitle}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 sm:gap-3">
            <span className="text-slate-400 font-semibold">
              Custom Software &amp; Digital Systems
            </span>
            <span>•</span>
            <span className="text-brand-400 font-semibold">100% Client Software Ownership</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
