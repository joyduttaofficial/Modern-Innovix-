import React, { Suspense, lazy } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { DataProvider, useData } from './context/DataContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { PAGE_INTRO_BN, BREADCRUMB_BN } from './i18n/translations';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MovingTicker } from './components/MovingTicker';
import { Statistics } from './components/Statistics';
import { SelectedWork } from './components/SelectedWork';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ServiceModal } from './components/ServiceModal';
import { BlogModal } from './components/BlogModal';
import { SeoHead } from './components/SeoHead';
import { AgentTools } from './components/AgentTools';
import { PageIntro } from './components/PageIntro';
import { ServicesDirectory } from './components/ServicesDirectory';
import { HomeSeoContent } from './components/HomeSeoContent';
import { ServicePage } from './components/pages/ServicePage';
import { BlogPostPage } from './components/pages/BlogPostPage';
import { PrivacyPage, TermsPage } from './components/pages/PrivacyPage';
import { NotFoundPage } from './components/pages/NotFoundPage';
import { getRouteMeta } from './seo/meta.js';

// The admin panel is large and rarely used: load it only when opened.
const AdminModal = lazy(() => import('./components/AdminModal').then((m) => ({ default: m.AdminModal })));

const AdminGate: React.FC = () => {
  const { isAdminOpen } = useData();
  if (!isAdminOpen) return null;
  return (
    <Suspense fallback={null}>
      <AdminModal />
    </Suspense>
  );
};

const MainContent: React.FC = () => {
  const { currentPage, currentRoute } = useData();
  const { lang } = useLanguage();
  const meta = getRouteMeta(currentRoute);
  const localizedIntro = lang === 'bn' ? PAGE_INTRO_BN[currentPage] : undefined;
  const localizedCrumbs =
    lang === 'bn' && Array.isArray(meta.breadcrumbs)
      ? meta.breadcrumbs.map((c: { name: string; path: string }) => ({
          ...c,
          name: BREADCRUMB_BN[c.name] || c.name,
        }))
      : meta.breadcrumbs;
  const intro = currentPage !== 'home' && meta.h1 ? (
    <PageIntro
      crumbs={localizedCrumbs}
      h1={localizedIntro?.h1 || meta.h1}
      intro={localizedIntro?.intro || meta.intro}
    />
  ) : null;
  const route = currentRoute as { serviceSlug?: string; post?: import('./types').BlogPost; path: string };

  return (
    <main className="flex-grow">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentRoute.path}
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
              <SelectedWork mode="home" />
              <ServicesSection />
              <HomeSeoContent />
              <ServicesDirectory />
              <ProcessSection />
              <AboutSection />
              <TestimonialsSection />
              <FaqSection />
              <BlogSection />
              <ContactSection />
            </>
          )}

          {currentPage === 'services' && (
            <>
              {intro}
              <ServicesSection />
              <ServicesDirectory />
              <ProcessSection />
              <FaqSection />
              <ContactSection />
            </>
          )}

          {currentPage === 'projects' && (
            <>
              {intro}
              <SelectedWork mode="all" />
              <ContactSection />
            </>
          )}

          {currentPage === 'about' && (
            <>
              {intro}
              <AboutSection />
              <Statistics />
            </>
          )}

          {currentPage === 'blogs' && (
            <>
              {intro}
              <BlogSection />
              <ContactSection />
            </>
          )}

          {currentPage === 'contact' && (
            <>
              {intro}
              <ContactSection />
            </>
          )}

          {currentPage === 'service' && route.serviceSlug && <ServicePage slug={route.serviceSlug} />}
          {currentPage === 'blogPost' && route.post && <BlogPostPage post={route.post} />}
          {currentPage === 'privacy' && <PrivacyPage />}
          {currentPage === 'terms' && <TermsPage />}
          {currentPage === 'notFound' && <NotFoundPage />}
        </motion.div>
      </AnimatePresence>
    </main>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <DataProvider>
          <SeoHead />
          <AgentTools />
          <div className="min-h-screen bg-[#FAF6F1] text-[#201F1B] flex flex-col font-sans selection:bg-[#273C8B] selection:text-white">
            <Header />
            <MainContent />
            <Footer />

            {/* Global Modals */}
            <ProjectModal />
            <ServiceModal />
            <BlogModal />
            <AdminGate />
          </div>
        </DataProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
