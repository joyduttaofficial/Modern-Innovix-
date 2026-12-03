import React from 'react';
import { useData } from '../context/DataContext';
import { ExternalLink, ArrowUpRight, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeIn } from './AnimatedSection';

export const SelectedWork: React.FC = () => {
  const { projects, setActiveProjectModal } = useData();

  const getDomainFromUrl = (url?: string): string => {
    if (!url) return 'moderninnovix.com';
    try {
      const parsed = new URL(url);
      return parsed.hostname.replace('www.', '');
    } catch {
      return url.replace('https://', '').replace('http://', '').replace('www.', '');
    }
  };

  return (
    <section id="projects" className="py-16 md:py-24 bg-[#FAF6F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="mb-16">
            <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-3">
              01 — SELECTED WORK
            </div>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#201F1B] tracking-tight mb-4">
              Projects we bring to <span className="font-serif-display italic text-[#273C8B]">life.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#77736B] max-w-2xl">
              From innovative AI-powered platforms to practical business solutions, explore the digital products and experiences built by Modern Innovix.
            </p>
          </div>
        </FadeIn>

        {/* Project List with Alternating Layout */}
        <div className="space-y-20 lg:space-y-28">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <FadeIn key={project.id} direction={isEven ? 'left' : 'right'} delay={0.1}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* Browser Window Mockup Frame */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <motion.div 
                      whileHover={{ y: -6, boxShadow: '0 25px 40px -15px rgba(39, 60, 139, 0.15)' }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="rounded-2xl border border-[#E3DED6] bg-[#FDFDFB] shadow-xs overflow-hidden group transition-all duration-300 cursor-pointer"
                      onClick={() => setActiveProjectModal(project)}
                    >
                      {/* Browser Bar */}
                      <div className="bg-[#FAF6F1] border-b border-[#E3DED6] px-4 py-3 flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-[#FF5F56]/80" />
                          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]/80" />
                          <div className="w-3 h-3 rounded-full bg-[#273C8B]/80" />
                        </div>
                        <div className="flex-1 bg-[#FDFDFB] border border-[#E3DED6] rounded-md px-3 py-1 text-xs text-[#77736B] font-mono text-center truncate max-w-md mx-auto flex items-center justify-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#273C8B]"></span>
                          {getDomainFromUrl(project.websiteUrl || `${project.title.toLowerCase().replace(/\s+/g, '')}.com`)}
                        </div>
                      </div>

                      {/* Screenshot Container */}
                      <div className="relative aspect-16/10 bg-[#FAF6F1] overflow-hidden">
                        <img
                          src={project.mockupUrl}
                          alt={`${project.title.trim()} – ${project.category.trim()} screenshot`}
                          width={1200}
                          height={750}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-700"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop';
                          }}
                        />
                        <div className="absolute inset-0 bg-black/20 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveProjectModal(project);
                            }}
                            className="px-5 py-2.5 rounded-full bg-[#273C8B] text-white font-medium text-sm shadow-md flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all"
                          >
                            <span>Explore Details</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </div>

                    </motion.div>
                  </div>

                  {/* Project Details */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-center ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {/* Status Tag */}
                    <div className="flex items-center gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                          project.status === 'Live'
                            ? 'bg-[#273C8B] text-white'
                            : project.status === 'In Development'
                            ? 'bg-[#FFBD2E]/20 text-[#8A6200]'
                            : 'bg-[#E3DED6] text-[#201F1B]'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {project.status}
                      </span>
                      <span className="text-xs text-[#77736B] font-mono">
                        {project.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#201F1B] mb-3">
                      {project.title}
                    </h3>

                    {/* Award Text if available */}
                    {project.awardText && (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#273C8B]/10 text-[#273C8B] text-xs font-medium mb-4">
                        <Trophy className="w-3.5 h-3.5" />
                        <span>{project.awardText}</span>
                      </div>
                    )}

                    {/* Description */}
                    <p className="text-sm sm:text-base text-[#77736B] leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Feature Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.featureTags.map((tag, tIdx) => (
                        <motion.span
                          key={tIdx}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1 rounded-md bg-[#FDFDFB] border border-[#E3DED6] text-xs font-medium text-[#201F1B]"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3">
                      {project.websiteUrl ? (
                        <motion.a
                          href={project.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#273C8B] text-white text-sm font-medium hover:bg-[#1E2F70] transition-all shadow-2xs"
                        >
                          <span>Visit live site</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </motion.a>
                      ) : (
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setActiveProjectModal(project)}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#273C8B] text-white text-sm font-medium hover:bg-[#1E2F70] transition-all shadow-2xs"
                        >
                          <span>Explore Project</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </motion.button>
                      )}

                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setActiveProjectModal(project)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FDFDFB] border border-[#E3DED6] text-[#201F1B] text-sm font-medium hover:bg-[#FAF6F1] transition-all"
                      >
                        <span>View Details</span>
                      </motion.button>
                    </div>

                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

      </div>
    </section>
  );
};
