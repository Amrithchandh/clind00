import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import { siteData } from '../data/siteData';
import ScrollReveal from './common/ScrollReveal';
import CustomButton from './ui/CustomButton';
import CustomAlert from './ui/CustomAlert';
import FlowingLinesCanvas from './common/FlowingLinesCanvas';

export default function ContactSection() {
  const sectionRef = useRef(null);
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

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    setFormData((prev) => ({
      ...prev,
      name: trimmedName,
      email: trimmedEmail,
      organization: prev.organization.trim(),
      message: trimmedMessage,
    }));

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
      ref={sectionRef}
      id="contact" 
      className="scroll-mt-16 min-h-[calc(100vh-4rem)] min-h-[calc(100svh-4rem)] flex flex-col justify-center py-12 sm:py-16 text-white relative overflow-hidden font-sans"
    >
      <FlowingLinesCanvas
        containerRef={sectionRef}
        color="#34d399"
        centerRatio={0.52}
        spreadRatio={0.68}
        maxSpreadPx={420}
        minOpacity={0.06}
        maxOpacity={0.3}
        phaseOffset={5.5}
      />
      <div className="relative z-10 site-container">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left Column: Heading and Direct Reach */}
          <ScrollReveal direction="up" delay={0} className="lg:col-span-5 text-left flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.45rem)] font-black tracking-tight text-white leading-[1.16]">
                READY TO REPLACE <br />
                PAPERWORK &amp; <br />
                <span className="font-display font-black text-brand-400">SPREADSHEETS?</span>
              </h2>
              <div className="w-14 h-[3px] bg-brand-400 rounded-full" />
              <p className="font-sans text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed pt-1">
                {siteData.ctaSection.description}
              </p>
            </div>

            {/* Direct Channels */}
            <div className="p-6 sm:p-8 rounded-2xl bg-petrol-950/75 border border-petrol-800 space-y-5">
              <div className="font-ui text-sm sm:text-base font-bold uppercase tracking-wider text-brand-400">
                Direct Contact
              </div>

              <div className="space-y-4 font-sans text-sm sm:text-base text-slate-200 font-medium">
                <div className="flex items-start gap-3.5 min-w-0">
                  <Mail className="w-5 h-5 text-brand-400 flex-shrink-0 mt-0.5" />
                  <a href={`mailto:${siteData.brand.email}`} className="hover:text-white transition-colors break-all">
                    {siteData.brand.email}
                  </a>
                </div>
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-brand-400 flex-shrink-0 mt-0.5" />
                  <a href={`tel:${siteData.brand.phoneRaw}`} className="hover:text-white transition-colors">
                    {siteData.brand.phone}
                  </a>
                </div>
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-brand-400 flex-shrink-0 mt-0.5" />
                  <span>{siteData.brand.location}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-petrol-800 font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                Response commitment: Direct reply from our team within 24 business hours.
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Working Consultation Form */}
          <ScrollReveal direction="up" delay={150} className="lg:col-span-7">
            <div className="bg-white text-slate-900 rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-8 shadow-2xl border border-slate-200 text-left">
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
                      maxLength={100}
                      placeholder="e.g., Rajesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-sans text-base sm:text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                      Business / Organization Name
                    </label>
                    <input
                      type="text"
                      maxLength={120}
                      placeholder="e.g., Apex Academy or City Motors"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-sans text-base sm:text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none font-medium"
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
                    maxLength={150}
                    placeholder="e.g., rajesh@company.com or +91 98765 43210"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-sans text-base sm:text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none font-medium"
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
                    maxLength={1500}
                    placeholder="Tell us about what's currently slowing your team down or what software tool you need..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 font-sans text-base sm:text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none font-medium"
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
