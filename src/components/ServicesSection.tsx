import React from 'react';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import {
  Code2,
  Globe,
  Layout,
  Sparkles,
  Megaphone,
  Search,
  Palette,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeIn, StaggerContainer, StaggerItem } from './AnimatedSection';

export const ServicesSection: React.FC = () => {
  const { services, setActiveServiceModal } = useData();
  const { t, localize, digits } = useLanguage();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-6 h-6 text-[#273C8B]" />;
      case 'Globe':
        return <Globe className="w-6 h-6 text-[#273C8B]" />;
      case 'Layout':
        return <Layout className="w-6 h-6 text-[#273C8B]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#273C8B]" />;
      case 'Megaphone':
        return <Megaphone className="w-6 h-6 text-[#273C8B]" />;
      case 'Search':
        return <Search className="w-6 h-6 text-[#273C8B]" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-[#273C8B]" />;
      default:
        return <Code2 className="w-6 h-6 text-[#273C8B]" />;
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-[#FAF6F1] border-t border-[#E3DED6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <FadeIn direction="up">
          <div className="mb-16">
            <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-3">
              {t.services.eyebrow}
            </div>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#201F1B] tracking-tight mb-4">
              {t.services.titleStart}
              <span className="font-serif-display italic text-[#273C8B]">{t.services.titleAccent}</span>
            </h2>
            <p className="text-base sm:text-lg text-[#77736B] max-w-2xl">
              {t.services.subtitle}
            </p>
          </div>
        </FadeIn>

        {/* Services Bento Grid */}
        <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <motion.div
                whileHover={{
                  y: -6,
                  scale: 1.01,
                  boxShadow: '0 20px 30px -10px rgba(39, 60, 139, 0.12)',
                  borderColor: '#273C8B',
                }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="bg-[#FDFDFB] border border-[#E3DED6] rounded-2xl p-7 flex flex-col justify-between h-full transition-colors duration-300 group cursor-pointer"
                onClick={() => setActiveServiceModal(service)}
              >
                <div>
                  {/* Top Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif-display text-2xl font-bold text-[#273C8B]">
                      {digits(service.number)}
                    </span>
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.15 }}
                      className="w-12 h-12 rounded-xl bg-[#273C8B]/10 flex items-center justify-center transition-transform"
                    >
                      {getIcon(service.iconName)}
                    </motion.div>
                  </div>

                  {/* Subtitle / Category Badge */}
                  {service.subtitle && (
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#273C8B] font-semibold mb-2">
                      {localize(service.subtitle)}
                    </div>
                  )}

                  {/* Title */}
                  <h3 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-3 group-hover:text-[#273C8B] transition-colors leading-tight">
                    {localize(service.title)}
                  </h3>

                  {/* Short Description */}
                  <p className="text-sm text-[#77736B] leading-relaxed mb-6">
                    {localize(service.description)}
                  </p>

                  {/* Key Deliverables Highlights */}
                  {service.features && service.features.length > 0 && (
                    <div className="mb-6 space-y-1.5">
                      <div className="text-[10px] uppercase font-mono tracking-wider font-bold text-[#77736B]">
                        {t.services.keyDeliverables}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {service.features.slice(0, 3).map((feat, idx) => (
                          <span key={idx} className="px-2.5 py-1 rounded-md bg-[#FAF6F1] border border-[#E3DED6] text-[11px] font-medium text-[#201F1B]">
                            {feat}
                          </span>
                        ))}
                        {service.features.length > 3 && (
                          <span className="px-2 py-1 rounded-md bg-[#FAF6F1] border border-[#E3DED6] text-[11px] font-medium text-[#273C8B]">
                            +{digits(service.features.length - 3)} {t.services.more}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer: Timeline & Learn More Action */}
                <div className="pt-4 border-t border-[#E3DED6]/60 space-y-3">
                  {service.estimatedTimeline && (
                    <div className="text-[11px] font-mono text-[#77736B] flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#273C8B]"></span>
                      <span>{localize(service.estimatedTimeline)}</span>
                    </div>
                  )}

                  <div className="inline-flex items-center justify-between text-xs font-semibold text-[#273C8B] group-hover:text-[#1E2F70] transition-colors w-full group/btn pt-1">
                    <span>{t.services.exploreDetails}</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
};
