import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PrioritySectors from './components/PrioritySectors';
import Services from './components/Services';
import AboutClarivens from './components/AboutClarivens';
import ContactSection from './components/ContactSection';
import ContactModal from './components/ContactModal';
import Footer from './components/Footer';
import SectionBackdrop from './components/common/SectionBackdrop';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('');

  const handleOpenContact = (serviceName = '') => {
    setModalService(serviceName);
    setModalOpen(true);
  };

  const handleCloseContact = () => {
    setModalOpen(false);
    setModalService('');
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-slate-900 font-sans selection:bg-brand-500 selection:text-white">
      {/* Sticky Header */}
      <Navbar onOpenContact={() => handleOpenContact()} />

      {/* Main Content */}
      <main>
        {/* Continuous White + Mint Wave Canvas across all main sections */}
        <div className="relative bg-white overflow-hidden">
          <SectionBackdrop variant="continuous" />

          {/* Hero Section */}
          <Hero onOpenContact={() => handleOpenContact()} />

          {/* 01 / About Clarivens */}
          <AboutClarivens />

          {/* 02 / What We Do */}
          <Services onOpenContact={(srv) => handleOpenContact(srv)} />

          {/* 03 / Who We Help */}
          <PrioritySectors onOpenContact={(sector) => handleOpenContact(sector)} />
        </div>

        {/* Continuous Dark Emerald Canvas across Contact & Footer */}
        <div className="relative bg-[#0c1e22] text-white overflow-hidden">
          <SectionBackdrop variant="dark" />

          {/* 04 / Tell Us About Your Project */}
          <ContactSection />

          {/* Comprehensive Footer */}
          <Footer onOpenContact={() => handleOpenContact()} />
        </div>
      </main>

      {/* Interactive Consultation Modal */}
      <ContactModal
        key={modalOpen ? modalService || 'open' : 'closed'}
        isOpen={modalOpen}
        onClose={handleCloseContact}
        preselectedService={modalService}
      />
    </div>
  );
}
