import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import { siteData } from '../data/siteData';
import ScrollReveal from './common/ScrollReveal';
import CustomButton from './ui/CustomButton';
import CustomAlert from './ui/CustomAlert';
import SectionBackdrop from './common/SectionBackdrop';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const abortControllerRef = useRef(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const { signal } = controller;

    setLoading(true);

    new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (signal.aborted) {
          reject(new DOMException('Aborted', 'AbortError'));
        } else {
          resolve({ success: true });
        }
      }, 500);

      signal.addEventListener('abort', () => {
        clearTimeout(timer);
        reject(new DOMException('Aborted', 'AbortError'));
      });
    })
      .then(() => {
        if (!isMountedRef.current || signal.aborted) return;
        setLoading(false);
        setSubmitted(true);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        if (isMountedRef.current) {
          setLoading(false);
        }
      });
  };

  return (
    <section 
      id="contact" 
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 bg-[#0d2226] text-white relative overflow-hidden border-b border-petrol-800 font-sans"
    >
      <SectionBackdrop variant="dark" />

      <div className="relative site-container">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Heading and Direct Reach */}
          <ScrollReveal direction="up" delay={0} className="lg:col-span-5 text-left space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-xl sm:text-3xl lg:text-[30px] xl:text-[34px] font-black tracking-tight text-white leading-[1.18]">
                READY TO REPLACE <br />
                PAPERWORK &amp; <br />
                <span className="font-display font-black text-brand-400">SPREADSHEETS?</span>
              </h2>
              <div className="w-12 h-[3px] bg-brand-400 rounded-full" />
              <p className="font-sans text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed pt-1">
                {siteData.ctaSection.description}
              </p>
            </div>

            {/* Direct Channels */}
            <div className="p-5 sm:p-6 rounded-2xl bg-petrol-950/70 border border-petrol-800 space-y-4">
              <div className="font-ui text-xs font-bold uppercase tracking-wider text-brand-400">
                Direct Contact
              </div>

              <div className="space-y-3 font-sans text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-brand-400 flex-shrink-0" />
                  <a href={`mailto:${siteData.brand.email}`} className="hover:text-white transition-colors break-all">
                    {siteData.brand.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-brand-400 flex-shrink-0" />
                  <a href={`tel:${siteData.brand.phoneRaw}`} className="hover:text-white transition-colors">
                    {siteData.brand.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-brand-400 flex-shrink-0" />
                  <span>{siteData.brand.location}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-petrol-800 font-sans text-xs text-slate-400">
                Response commitment: Direct reply from our team within 24 business hours.
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Working Consultation Form */}
          <ScrollReveal direction="up" delay={150} className="lg:col-span-7">
            <div className="bg-white text-slate-900 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl border border-slate-200 text-left">
            {submitted ? (
              <div className="py-6 text-center space-y-5 font-sans">
                <CustomAlert 
                  type="success"
                  title="Message Received"
                  className="mb-4 text-left"
                >
                  Thank you, <strong className="font-semibold text-emerald-950">{formData.name}</strong>. Our team will review your note and reply within 24 business hours.
                </CustomAlert>

                <div className="bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200/80 text-left space-y-3 font-sans">
                  <span className="text-xs uppercase tracking-wider text-slate-500 font-bold block">
                    Your Message Summary
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-slate-500 block">Name:</span>
                      <span className="font-semibold text-slate-800">{formData.name}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Business:</span>
                      <span className="font-semibold text-slate-800">{formData.organization || 'Not specified'}</span>
                    </div>
                  </div>
                  {formData.message && (
                    <div className="pt-2 border-t border-slate-200/60 text-xs">
                      <span className="text-slate-500 block mb-1">Challenge:</span>
                      <p className="text-slate-700 italic">"{formData.message}"</p>
                    </div>
                  )}
                </div>

                <div className="pt-2 flex justify-center">
                  <CustomButton
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        organization: '',
                        message: ''
                      });
                    }}
                  >
                    Send Another Message
                  </CustomButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="pb-3 border-b border-slate-100">
                  <h3 className="font-heading text-xl font-bold tracking-tight text-slate-900">
                    Get in Touch
                  </h3>
                </div>

                {/* Form fields: Name & Business */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Rajesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-sans text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                      Business / Organization Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Apex Academy or City Motors"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-sans text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none font-medium"
                    />
                  </div>
                </div>

                {/* Email or Phone */}
                <div>
                  <label className="block font-sans text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address or Phone Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., rajesh@company.com or +91 98765 43210"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-sans text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none font-medium"
                  />
                </div>

                {/* What challenge are you looking to solve? */}
                <div>
                  <label className="block font-sans text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    What challenge are you looking to solve? *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about what's currently slowing your team down or what software tool you need..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-sans text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none font-medium"
                  ></textarea>
                </div>

                <CustomButton
                  type="submit"
                  disabled={loading}
                  loading={loading}
                  variant="emerald"
                  size="md"
                  pill
                  icon={ArrowUpRight}
                  className="w-full py-3.5 font-bold tracking-wide"
                >
                  {siteData.ctaSection.buttonText}
                </CustomButton>
              </form>
            )}
          </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
