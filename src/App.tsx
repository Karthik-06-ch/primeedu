import React from 'react';
import { MotionConfig } from 'framer-motion';
import { FloatingWhatsAppButton, Footer, Navbar } from './components/Layout';
import { HomePage } from './pages/HomePage';

export function App() {
  const handleSectionClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative bg-[#F4F6FA] text-[#141B34] max-[1399px]:h-dvh max-[1399px]:flex max-[1399px]:flex-col max-[1399px]:overflow-hidden min-[1400px]:min-h-screen">
        <div
          id="scroll-viewport"
          className="max-[1399px]:flex-1 max-[1399px]:overflow-y-auto max-[1399px]:overflow-x-hidden"
        >
          <Navbar onSectionClick={handleSectionClick} />
          <main>
            <HomePage onSectionClick={handleSectionClick} />
          </main>
          <Footer onSectionClick={handleSectionClick} />
        </div>
        <FloatingWhatsAppButton />
      </div>
    </MotionConfig>
  );
}

export default App;
