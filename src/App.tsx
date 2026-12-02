import React from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { DataProvider, useData } from './context/DataContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MovingTicker } from './components/MovingTicker';
import { Statistics } from './components/Statistics';
import { SelectedWork } from './components/SelectedWork';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ServiceModal } from './components/ServiceModal';
import { BlogModal } from './components/BlogModal';
import { AdminModal } from './components/AdminModal';
import { SeoHead } from './components/SeoHead';

const MainContent: React.FC = () => {
  const { currentPage } = useData();

  return (
    <main className="flex-grow">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          {currentPage === 'home' && (
            <>
              <Hero />
              <MovingTicker />
              <Statistics />
              <SelectedWork />
              <ServicesSection />
              <ProcessSection />
              <AboutSection />
              <FaqSection />
              <BlogSection />
              <ContactSection />
            </>
          )}

          {currentPage === 'services' && (
            <>
              <ServicesSection />
              <ProcessSection />
              <FaqSection />
              <ContactSection />
            </>
          )}

          {currentPage === 'projects' && (
            <>
              <SelectedWork />
              <ContactSection />
            </>
          )}

          {currentPage === 'about' && (
            <>
              <AboutSection />
              <Statistics />
            </>
          )}

          {currentPage === 'blogs' && (
            <>
              <BlogSection />
              <ContactSection />
            </>
          )}

          {currentPage === 'contact' && (
            <>
              <ContactSection />
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <DataProvider>
        <SeoHead />
        <div className="min-h-screen bg-[#FAF6F1] text-[#201F1B] flex flex-col font-sans selection:bg-[#1B6046] selection:text-white">
          <Header />
          <MainContent />
          <Footer />

          {/* Global Modals */}
          <ProjectModal />
          <ServiceModal />
          <BlogModal />
          <AdminModal />
        </div>
      </DataProvider>
    </MotionConfig>
  );
}
