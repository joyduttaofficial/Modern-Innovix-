import React from 'react';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import { Check, Target, Eye, UserCheck, Sparkles, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeIn, StaggerContainer, StaggerItem, HoverCard } from './AnimatedSection';

export const AboutSection: React.FC = () => {
  const { companyInfo } = useData();
  const { t, localize } = useLanguage();

  return (
    <section id="about" className="py-16 md:py-24 bg-[#FAF6F1] border-t border-[#E3DED6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Label & Main Heading */}
        <FadeIn direction="up">
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#273C8B]/20 bg-[#273C8B]/5 mb-4">
              <MapPin className="w-3.5 h-3.5 text-[#273C8B]" />
              <span className="text-xs font-semibold tracking-wider text-[#273C8B] uppercase font-mono">
                {t.about.badge}
              </span>
            </div>

            <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#201F1B] tracking-tight mb-6">
              {t.about.titleStart}
              <span className="font-serif-display italic text-[#273C8B]">{t.about.titleAccent}</span>
            </h2>

            <div className="max-w-4xl text-base sm:text-lg text-[#77736B] leading-relaxed space-y-4">
              <p>
                <strong className="text-[#201F1B]">{t.about.intro1Lead}</strong>
                {t.about.intro1}
              </p>
              <p>{t.about.intro2}</p>
              <p>{t.about.intro3}</p>
            </div>
          </div>
        </FadeIn>

        {/* Company Overview Image Showcase */}
        {companyInfo.aboutImageUrl && (
          <FadeIn direction="up" delay={0.15}>
            <motion.div
              whileHover={{ scale: 1.005 }}
              className="rounded-3xl border border-[#E3DED6] bg-[#FDFDFB] p-3 shadow-md overflow-hidden mb-20"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-21/9 bg-[#FAF6F1] group">
                <img
                  src={companyInfo.aboutImageUrl}
                  alt="Modern Innovix company photo"
                  width={1200}
                  height={514}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.visibility = 'hidden';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-10 text-white">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#273C8B] text-white text-xs font-semibold w-max mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t.about.studioBadge}</span>
                  </div>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-bold">
                    {t.about.studioHeadline}
                  </h3>
                </div>
              </div>
            </motion.div>
          </FadeIn>
        )}

        {/* Mission & Vision Cards */}
        <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <StaggerItem>
            <HoverCard className="bg-[#FDFDFB] border border-[#E3DED6] rounded-3xl p-8 shadow-2xs hover:border-[#273C8B] transition-colors h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#273C8B]/10 text-[#273C8B] flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="font-serif-display text-2xl font-bold text-[#201F1B]">
                  {t.about.missionTitle}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#77736B] leading-relaxed">
                {t.about.missionText}
              </p>
            </HoverCard>
          </StaggerItem>

          <StaggerItem>
            <HoverCard className="bg-[#FDFDFB] border border-[#E3DED6] rounded-3xl p-8 shadow-2xs hover:border-[#273C8B] transition-colors h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#273C8B]/10 text-[#273C8B] flex items-center justify-center">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="font-serif-display text-2xl font-bold text-[#201F1B]">
                  {t.about.visionTitle}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#77736B] leading-relaxed">
                {t.about.visionText}
              </p>
            </HoverCard>
          </StaggerItem>
        </StaggerContainer>

        {/* Our Approach (5 Steps) */}
        <div className="mb-20">
          <FadeIn direction="up">
            <div className="mb-10">
              <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-2">
                {t.about.methodologyEyebrow}
              </div>
              <h3 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#201F1B]">
                {t.about.methodologyTitleStart}
                <span className="font-serif-display italic text-[#273C8B]">
                  {t.about.methodologyTitleAccent}
                </span>
              </h3>
            </div>
          </FadeIn>

          <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {t.about.approachSteps.map((step) => (
              <StaggerItem key={step.num}>
                <motion.div
                  whileHover={{ y: -4, borderColor: '#273C8B' }}
                  className="bg-[#FDFDFB] border border-[#E3DED6] rounded-2xl p-6 flex flex-col justify-between h-full transition-colors cursor-pointer"
                >
                  <div>
                    <div className="font-serif-display text-2xl font-bold text-[#273C8B] mb-3">
                      {step.num}
                    </div>
                    <h4 className="font-serif-display text-lg font-bold text-[#201F1B] mb-2">
                      {step.name}
                    </h4>
                    <p className="text-xs text-[#77736B] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* MEET OUR FOUNDER SECTION */}
        <FadeIn direction="up">
          <div className="bg-[#FDFDFB] border border-[#E3DED6] rounded-3xl p-8 sm:p-12 shadow-sm mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

              {/* Founder Photo */}
              <div className="lg:col-span-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl border border-[#E3DED6] bg-[#FAF6F1] overflow-hidden aspect-3/4 shadow-2xs relative group"
                >
                  <img
                    src={companyInfo.founderImageUrl || '/assets/aistudio/cropped-MI-Logo-_c3a49480.png'}
                    alt={`${companyInfo.founderName || 'Joy Dutta'}, founder of Modern Innovix`}
                    width={600}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full ${companyInfo.founderImageUrl ? 'object-cover' : 'object-contain p-10 bg-white'} group-hover:scale-105 transition-transform duration-500`}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/aistudio/cropped-MI-Logo-_c3a49480.png';
                    }}
                  />
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#FAF6F1]/95 backdrop-blur-xs border border-[#E3DED6]">
                    <div className="font-serif-display text-lg font-bold text-[#201F1B]">
                      {localize(companyInfo.founderName || 'Joy Dutta')}
                    </div>
                    <div className="text-xs font-medium text-[#273C8B]">
                      {localize(companyInfo.founderTitle || 'Founder, Modern Innovix')}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Founder Story */}
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#273C8B]/10 text-[#273C8B] text-xs font-semibold">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{t.about.founderBadge}</span>
                </div>

                <h3 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#201F1B]">
                  {localize(companyInfo.founderName || 'Joy Dutta')}
                </h3>
                <p className="text-sm font-semibold text-[#273C8B]">
                  {localize(companyInfo.founderTitle || 'Founder, Modern Innovix')}
                </p>

                <div className="text-sm sm:text-base text-[#77736B] leading-relaxed space-y-3 pt-2">
                  <p>
                    {t.about.founderP1Prefix}
                    <strong className="text-[#201F1B]">{localize(companyInfo.founderName || 'Joy Dutta')}</strong>
                    {t.about.founderP1Suffix}
                  </p>
                  <p>{t.about.founderP2}</p>
                  <p>{t.about.founderP3}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] font-serif-display italic text-[#201F1B] text-base mt-4 shadow-2xs">
                  {t.about.founderQuote}
                </div>
              </div>

            </div>
          </div>
        </FadeIn>

        {/* Why Choose Modern Innovix */}
        <div className="bg-[#FAF6F1] border border-[#E3DED6] rounded-3xl p-8 sm:p-12 mb-16">
          <FadeIn direction="up">
            <div className="max-w-3xl mb-8">
              <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-2">
                {t.about.whyEyebrow}
              </div>
              <h3 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#201F1B]">
                {t.about.whyTitleStart}
                <span className="font-serif-display italic text-[#273C8B]">{t.about.whyTitleAccent}</span>
              </h3>
            </div>
          </FadeIn>

          <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.about.whyPoints.map((pt, idx) => (
              <StaggerItem key={idx}>
                <motion.div
                  whileHover={{ y: -3, borderColor: '#273C8B' }}
                  className="p-5 rounded-2xl bg-[#FDFDFB] border border-[#E3DED6] h-full transition-colors cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-[#273C8B] text-white flex items-center justify-center mb-3 shadow-2xs">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <h4 className="font-bold text-sm text-[#201F1B] mb-1">
                    {pt.title}
                  </h4>
                  <p className="text-xs text-[#77736B] leading-relaxed">
                    {pt.desc}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Commitment Banner */}
        <FadeIn direction="up">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="p-8 sm:p-12 rounded-3xl bg-[#273C8B] text-white text-center space-y-4 shadow-lg"
          >
            <h3 className="font-serif-display text-2xl sm:text-4xl font-bold">
              {t.about.ctaTitle}
            </h3>
            <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto leading-relaxed">
              {t.about.ctaText}
            </p>
            <div className="pt-4">
              <span className="font-serif-display italic text-lg sm:text-xl text-[#FFBD2E]">
                {t.about.ctaTagline}
              </span>
            </div>
          </motion.div>
        </FadeIn>

      </div>
    </section>
  );
};
