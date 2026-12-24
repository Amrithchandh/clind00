import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PrioritySectors from './components/PrioritySectors';
import Services from './components/Services';
import AboutClarivens from './components/AboutClarivens';
import ContactSection from './components/ContactSection';
import ContactModal from './components/ContactModal';
import Footer from './components/Footer';
import SectionBackdrop from './components/common/SectionBackdrop';

const VALID_PAGES = new Set(['hero', 'about', 'services', 'solutions', 'contact']);

const PAGE_TITLES = {
  hero: 'Clarivens IT Solutions LLP | Custom Business Software & Internal Portals',
  about: 'About Us — Clarivens IT Solutions LLP',
  services: 'What We Do — Clarivens IT Solutions LLP',
  solutions: 'Who We Help — Clarivens IT Solutions LLP',
  contact: 'Contact Us — Clarivens IT Solutions LLP',
};

const getPageFromHash = () => {
  const hash = window.location.hash.replace('#', '');
  return VALID_PAGES.has(hash) ? hash : 'hero';
};

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('');

  useEffect(() => {
    document.title = PAGE_TITLES[activePage] || PAGE_TITLES.hero;
  }, [activePage]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToPage = useCallback((pageId) => {
    const target = VALID_PAGES.has(pageId) ? pageId : 'hero';
    setActivePage(target);
    if (window.location.hash !== `#${target}`) {
      window.history.pushState(null, '', `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenContact = (serviceName = '') => {
    setModalService(serviceName);
    setModalOpen(true);
  };

  const handleCloseContact = () => {
    setModalOpen(false);
    setModalService('');
  };

  const isDarkPage = activePage === 'contact';

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-white text-slate-900 font-sans selection:bg-brand-500 selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#064e3b] focus:text-white focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      {/* Sticky Header */}
      <Navbar
        activePage={activePage}
        onNavigate={navigateToPage}
        onOpenContact={() => handleOpenContact()}
      />

      {/* Single Active Page View */}
      <main id="main-content" className="flex-1 flex flex-col">
        {isDarkPage ? (
          <div className="relative flex-1 bg-[#0c1e22] text-white overflow-hidden flex flex-col justify-between">
            <SectionBackdrop variant="dark" />
            <ContactSection />
            <Footer onNavigate={navigateToPage} onOpenContact={() => handleOpenContact()} />
          </div>
        ) : (
          <div className="relative flex-1 bg-white overflow-hidden flex flex-col justify-between">
            <SectionBackdrop variant="light" />
            <div className="relative flex-1 flex flex-col">
              {activePage === 'hero' && (
                <Hero
                  onOpenContact={() => handleOpenContact()}
                  onNavigate={navigateToPage}
                />
              )}
              {activePage === 'about' && (
                <AboutClarivens
                  onOpenContact={() => handleOpenContact()}
                  onNavigate={navigateToPage}
                />
              )}
              {activePage === 'services' && (
                <Services onOpenContact={(srv) => handleOpenContact(srv)} />
              )}
              {activePage === 'solutions' && (
                <PrioritySectors onOpenContact={(sector) => handleOpenContact(sector)} />
              )}
            </div>
            <div className="relative bg-[#0c1e22] text-white overflow-hidden">
              <SectionBackdrop variant="dark" />
              <Footer onNavigate={navigateToPage} onOpenContact={() => handleOpenContact()} />
            </div>
          </div>
        )}
      </main>

      {/* Interactive Consultation Modal */}
      <ContactModal
        key={modalService || 'default'}
        isOpen={modalOpen}
        onClose={handleCloseContact}
        preselectedService={modalService}
      />
    </div>
  );
}
