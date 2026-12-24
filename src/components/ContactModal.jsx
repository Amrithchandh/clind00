import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import CustomDialog from './ui/CustomDialog';
import CustomButton from './ui/CustomButton';
import CustomAlert from './ui/CustomAlert';

export default function ContactModal({ isOpen, onClose, preselectedService = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    contact: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const abortControllerRef = useRef(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    if (isOpen && preselectedService) {
      setFormData((prev) => ({
        ...prev,
        notes: prev.notes || `Interested in: ${preselectedService}`,
      }));
    }
  }, [isOpen, preselectedService]);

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
    const trimmedContact = formData.contact.trim();
    const trimmedNotes = formData.notes.trim();
    if (!trimmedName || !trimmedContact || !trimmedNotes) {
      setErrorMsg('Please fill in your name, contact details, and project message.');
      return;
    }
    setErrorMsg('');

    setFormData((prev) => ({
      ...prev,
      name: trimmedName,
      company: prev.company.trim(),
      contact: trimmedContact,
      notes: trimmedNotes,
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
        if (isMountedRef.current) setLoading(false);
      });
  };

  const handleClose = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setSubmitted(false);
    setErrorMsg('');
    setFormData({ name: '', company: '', contact: '', notes: '' });
    onClose();
  };

  return (
    <CustomDialog
      isOpen={isOpen}
      onClose={handleClose}
      title="Get in Touch"
      subtitle="Tell us about the challenge you're looking to solve. We'll listen and get back within 24 business hours."
      maxWidth="max-w-lg"
    >
      {submitted ? (
        <div className="py-4 space-y-5 animate-in fade-in duration-200 font-sans">
          <CustomAlert
            type="success"
            title="Message Received"
            className="text-left"
          >
            Thank you, <strong className="font-semibold text-emerald-950">{formData.name}</strong>. Our team will review your message and reply within 24 business hours.
          </CustomAlert>

          <div className="pt-2 flex justify-center">
            <CustomButton
              variant="emerald"
              size="md"
              pill
              onClick={handleClose}
              className="font-ui font-semibold"
            >
              Close Window
            </CustomButton>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-left font-sans">
          {errorMsg && (
            <CustomAlert type="error" title="Missing Information" onClose={() => setErrorMsg('')}>
              {errorMsg}
            </CustomAlert>
          )}
          <div>
            <label htmlFor="modal-name" className="block font-sans text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Your Name *
            </label>
            <input
              id="modal-name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="e.g., Rajesh Kumar"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-slate-300 font-sans focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20 focus:outline-none font-medium"
            />
          </div>

          <div>
            <label htmlFor="modal-company" className="block font-sans text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Business / Organization Name
            </label>
            <input
              id="modal-company"
              type="text"
              autoComplete="organization"
              maxLength={120}
              placeholder="e.g., Apex Academy or City Motors"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-slate-300 font-sans focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20 focus:outline-none font-medium"
            />
          </div>

          <div>
            <label htmlFor="modal-contact" className="block font-sans text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Email Address or Phone Number *
            </label>
            <input
              id="modal-contact"
              type="text"
              autoComplete="email"
              required
              maxLength={150}
              placeholder="e.g., rajesh@company.com or +91 98765 43210"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-slate-300 font-sans focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20 focus:outline-none font-medium"
            />
          </div>

          <div>
            <label htmlFor="modal-notes" className="block font-sans text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              What challenge are you looking to solve? *
            </label>
            <textarea
              id="modal-notes"
              required
              rows={3}
              maxLength={1500}
              placeholder="Tell us about what's currently slowing your team down or what software tool you need..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-slate-300 font-sans focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20 focus:outline-none font-medium"
            ></textarea>
          </div>

          <div className="pt-2">
            <CustomButton
              type="submit"
              variant="emerald"
              size="md"
              pill
              loading={loading}
              disabled={loading}
              icon={ArrowUpRight}
              className="w-full py-3.5 font-ui font-bold text-xs tracking-wide"
            >
              Get in Touch
            </CustomButton>
          </div>
        </form>
      )}
    </CustomDialog>
  );
}
