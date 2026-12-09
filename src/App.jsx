import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SignatureDishes from './components/SignatureDishes';
import MenuSection from './components/MenuSection';
import Gallery from './components/Gallery';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import Footer from './components/Footer';
import { WhatsAppButton, WhatsAppConfigModal } from './components/WhatsAppButton';

export default function App() {
  const [waModalOpen, setWaModalOpen] = useState(false);
  const openWhatsAppModal = () => setWaModalOpen(true);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero onOpenWhatsAppPlaceholder={openWhatsAppModal} />
        <About />
        <SignatureDishes />
        <MenuSection onOpenWhatsAppPlaceholder={openWhatsAppModal} />
        <Gallery />
        <Experience />
        <Testimonials />
        <Location />
      </main>

      <Footer onOpenWhatsAppPlaceholder={openWhatsAppModal} />

      <WhatsAppButton
        variant="floating"
        onPlaceholderClick={openWhatsAppModal}
      />

      <WhatsAppConfigModal
        isOpen={waModalOpen}
        onClose={() => setWaModalOpen(false)}
      />
    </>
  );
}
