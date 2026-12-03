import React, { useRef } from 'react';
import { useData } from '../context/DataContext';
import { ArrowRight, Check, Trophy, Sparkles } from 'lucide-react';
import { TechCanvas } from './TechCanvas';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn, StaggerContainer, StaggerItem, HoverCard } from './AnimatedSection';

export const Hero: React.FC = () => {
  const { companyInfo } = useData();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const canvasY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);

  const highlightPoints = [
    'Custom Software Development',
    'Modern Website Development',
    'Digital Transformation',
    'Scalable Digital Solutions'
  ];

  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FAF9F5] via-[#FDFDFB] to-[#F5F2EC]"
    >
      {/* Interactive Tech Particle Canvas Background with Subtle Scroll Parallax */}
      <motion.div
        style={{ y: canvasY, opacity: canvasOpacity }}
        className="absolute inset-0 pointer-events-none z-0"
        aria-hidden="true"
      >
        <TechCanvas />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Animated Blue Category Label */}
        <FadeIn immediate direction="down" delay={0.05}>
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#273C8B]/20 bg-[#273C8B]/5 backdrop-blur-xs mb-8 shadow-2xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#273C8B] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#273C8B]"></span>
            </span>
            <h1 className="text-xs font-semibold tracking-wider text-[#273C8B] uppercase font-mono">
              Custom Software, Website Development &amp; Digital Marketing in Bangladesh
            </h1>
          </motion.div>
        </FadeIn>

        {/* Main Headline & Staggered Hero Content */}
        <div className="max-w-4xl">
          <FadeIn immediate direction="up" delay={0.15}>
            <p className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-bold text-[#201F1B] tracking-tight leading-[1.1] mb-6">
              {companyInfo.heroHeadline}{' '}
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="font-serif-display italic text-[#273C8B] font-normal block sm:inline relative"
              >
                {companyInfo.heroHighlightWord}
              </motion.span>
            </p>
          </FadeIn>

          <FadeIn immediate direction="up" delay={0.28}>
            <p className="text-lg sm:text-xl text-[#77736B] leading-relaxed max-w-2xl font-normal mb-8">
              {companyInfo.heroSubheadline}
            </p>
          </FadeIn>

          {/* Action CTAs */}
          <FadeIn immediate direction="up" delay={0.4}>
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <motion.a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll('#contact');
                }}
                whileHover={{ scale: 1.04, boxShadow: '0 12px 24px -6px rgba(39, 60, 139, 0.35)' }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#273C8B] text-white font-medium text-base transition-all shadow-md active:scale-95 group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll('#projects');
                }}
                whileHover={{ scale: 1.03, backgroundColor: '#FAF6F1', borderColor: '#273C8B' }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FDFDFB]/90 backdrop-blur-xs text-[#201F1B] border border-[#E3DED6] font-medium text-base transition-all active:scale-95 shadow-2xs"
              >
                <Sparkles className="w-4 h-4 text-[#273C8B]" />
                <span>Explore Our Work</span>
              </motion.a>
            </div>
          </FadeIn>
        </div>

        {/* Animated Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="w-full h-px bg-gradient-to-r from-transparent via-[#E3DED6] to-transparent my-8 origin-left"
        />

        {/* Highlight Points & Trophy Badge Row */}
        <StaggerContainer immediate delayChildren={0.5} staggerDelay={0.1} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

          {/* 4 Checkmark Features */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {highlightPoints.map((point, index) => (
              <StaggerItem key={index}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white/60 transition-all"
                >
                  <div className="w-5 h-5 rounded-full bg-[#273C8B]/10 text-[#273C8B] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-medium text-[#201F1B]">
                    {point}
                  </span>
                </motion.div>
              </StaggerItem>
            ))}
          </div>

          {/* Trophy Highlight Badge */}
          <StaggerItem className="lg:col-span-4 flex justify-start lg:justify-end">
            <HoverCard className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#FDFDFB]/95 backdrop-blur-xs border border-[#E3DED6] shadow-2xs cursor-pointer">
              <div className="p-2.5 rounded-xl bg-[#273C8B]/10 text-[#273C8B]">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#201F1B]">
                  Modern Innovix Excellence
                </div>
                <div className="text-xs text-[#77736B]">
                  Dedicated Quality Software & AI Studio
                </div>
              </div>
            </HoverCard>
          </StaggerItem>

        </StaggerContainer>

      </div>
    </section>
  );
};
