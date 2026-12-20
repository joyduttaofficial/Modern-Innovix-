import React, { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import { ExternalLink, ArrowUpRight, ArrowRight, Trophy, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeIn, StaggerContainer, StaggerItem } from './AnimatedSection';
import { AppLink } from './AppLink';
import { Project } from '../types';

interface SelectedWorkProps {
  mode?: 'home' | 'all';
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ mode = 'home' }) => {
  const { projects, homeProjects, setActiveProjectModal } = useData();
  const { t, localize, digits } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const isHome = mode === 'home';

  const getDomainFromUrl = (url?: string): string => {
    if (!url) return 'moderninnovix.com';
    try {
      const parsed = new URL(url);
      return parsed.hostname.replace('www.', '');
    } catch {
      return url.replace('https://', '').replace('http://', '').replace('www.', '');
    }
  };

  // Extract concise primary categories for filtering on /projects
  const categories = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    projects.forEach((p) => {
      const primary = (p.category.split('|')[0] || p.category).trim();
      if (primary && !seen.has(primary)) {
        seen.add(primary);
        list.push(primary);
      }
    });
    return list;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (isHome) return homeProjects;
    // On /projects, show pinned Top 3 first, then the rest newest-first
    const sorted = [...projects].sort((a, b) => {
      if (Boolean(a.showOnHome) !== Boolean(b.showOnHome)) {
        return a.showOnHome ? -1 : 1;
      }
      if (a.showOnHome && b.showOnHome) {
        const orderA = typeof a.homeOrder === 'number' && a.homeOrder > 0 ? a.homeOrder : 99;
        const orderB = typeof b.homeOrder === 'number' && b.homeOrder > 0 ? b.homeOrder : 99;
        if (orderA !== orderB) return orderA - orderB;
      }
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    });
    if (selectedCategory === 'ALL') return sorted;
    return sorted.filter((p) => {
      const primary = (p.category.split('|')[0] || p.category).trim();
      return primary === selectedCategory;
    });
  }, [isHome, homeProjects, projects, selectedCategory]);

  const remainingCount = Math.max(0, projects.length - homeProjects.length);

  const renderStatusPill = (status: Project['status']) => (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
        status === 'Live'
          ? 'bg-[#273C8B] text-white'
          : status === 'In Development'
          ? 'bg-[#FFBD2E]/20 text-[#8A6200]'
          : 'bg-[#E3DED6] text-[#201F1B]'
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {localize(status)}
    </span>
  );

  return (
    <section id="projects" className="py-16 md:py-24 bg-[#FAF6F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <FadeIn direction="up">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-3">
                {isHome ? t.projects.homeEyebrow : t.projects.allEyebrow}
              </div>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#201F1B] tracking-tight mb-4">
                {isHome ? t.projects.homeTitleStart : t.projects.allTitleStart}
                <span className="font-serif-display italic text-[#273C8B]">
                  {isHome ? t.projects.homeTitleAccent : t.projects.allTitleAccent}
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#77736B] max-w-2xl">
                {isHome ? t.projects.homeSubtitle : t.projects.allSubtitle}
              </p>
            </div>

            {isHome && (
              <AppLink
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FDFDFB] border border-[#273C8B]/30 text-[#273C8B] text-sm font-semibold hover:bg-[#273C8B] hover:text-white transition-all shadow-2xs shrink-0 self-start md:self-auto"
              >
                <span>
                  {t.projects.viewAllCta} ({digits(projects.length)})
                </span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            )}
          </div>
        </FadeIn>

        {/* HOMEPAGE: Top 3 Alternating Spotlight Layout */}
        {isHome ? (
          <>
            <div className="space-y-20 lg:space-y-28">
              {filteredProjects.map((project, index) => {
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
                                className="px-5 py-2.5 rounded-full bg-[#273C8B] text-white font-medium text-sm shadow-md flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all cursor-pointer"
                              >
                                <span>{t.projects.exploreDetails}</span>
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
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                          {renderStatusPill(project.status)}
                          <span className="text-xs text-[#77736B] font-mono">
                            {localize(project.category)}
                          </span>
                        </div>

                        <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#201F1B] mb-3">
                          {project.title}
                        </h3>

                        {project.awardText && (
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#273C8B]/10 text-[#273C8B] text-xs font-medium mb-4 w-fit">
                            <Trophy className="w-3.5 h-3.5 shrink-0" />
                            <span>{localize(project.awardText)}</span>
                          </div>
                        )}

                        <p className="text-sm sm:text-base text-[#77736B] leading-relaxed mb-6">
                          {localize(project.description)}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-8">
                          {project.featureTags.map((tag, tIdx) => (
                            <motion.span
                              key={tIdx}
                              whileHover={{ scale: 1.05 }}
                              className="px-3 py-1 rounded-md bg-[#FDFDFB] border border-[#E3DED6] text-xs font-medium text-[#201F1B]"
                            >
                              {localize(tag)}
                            </motion.span>
                          ))}
                        </div>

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
                              <span>{t.projects.visitLive}</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </motion.a>
                          ) : (
                            <motion.button
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => setActiveProjectModal(project)}
                              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#273C8B] text-white text-sm font-medium hover:bg-[#1E2F70] transition-all shadow-2xs cursor-pointer"
                            >
                              <span>{t.projects.exploreProject}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </motion.button>
                          )}

                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setActiveProjectModal(project)}
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FDFDFB] border border-[#E3DED6] text-[#201F1B] text-sm font-medium hover:bg-[#FAF6F1] transition-all cursor-pointer"
                          >
                            <span>{t.projects.viewDetails}</span>
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>

            {/* Bottom View All Projects CTA */}
            <FadeIn direction="up" delay={0.1}>
              <div className="mt-16 pt-10 border-t border-[#E3DED6] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-[#77736B]">
                  {t.projects.showingCount(filteredProjects.length, projects.length)}
                  {remainingCount > 0 ? ` · ${digits(remainingCount)} ${t.projects.moreCount}` : ''}
                </div>
                <AppLink
                  to="/projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#273C8B] text-white text-sm font-semibold hover:bg-[#1E2F70] transition-all shadow-sm hover:shadow-md"
                >
                  <span>{t.projects.viewAllCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            </FadeIn>
          </>
        ) : (
          /* ALL PROJECTS PAGE: Category Filter + Clean Responsive Showcase Grid */
          <>
            {categories.length > 1 && (
              <div className="mb-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E3DED6]">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('ALL')}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      selectedCategory === 'ALL'
                        ? 'bg-[#273C8B] text-white border-[#273C8B]'
                        : 'bg-[#FDFDFB] text-[#201F1B] border-[#E3DED6] hover:border-[#273C8B]'
                    }`}
                  >
                    {t.projects.filterAll} ({digits(projects.length)})
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                        selectedCategory === cat
                          ? 'bg-[#273C8B] text-white border-[#273C8B]'
                          : 'bg-[#FDFDFB] text-[#201F1B] border-[#E3DED6] hover:border-[#273C8B]'
                      }`}
                    >
                      {localize(cat)}
                    </button>
                  ))}
                </div>

                <div className="text-xs font-mono text-[#77736B]">
                  {t.projects.showingCount(filteredProjects.length, projects.length)}
                </div>
              </div>
            )}

            {filteredProjects.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-[#FDFDFB] border border-[#E3DED6] text-sm text-[#77736B]">
                {t.projects.emptyFilter}
              </div>
            ) : (
              <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredProjects.map((project) => (
                  <StaggerItem key={project.id} className="h-full">
                    <motion.article
                      whileHover={{
                        y: -6,
                        boxShadow: '0 22px 36px -14px rgba(39, 60, 139, 0.14)',
                        borderColor: '#273C8B',
                      }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      onClick={() => setActiveProjectModal(project)}
                      className="bg-[#FDFDFB] border border-[#E3DED6] rounded-2xl overflow-hidden flex flex-col justify-between h-full transition-colors cursor-pointer group"
                    >
                      <div>
                        {/* Compact Browser Bar */}
                        <div className="bg-[#FAF6F1] border-b border-[#E3DED6] px-3.5 py-2 flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#273C8B]/80" />
                          </div>
                          <div className="flex-1 bg-[#FDFDFB] border border-[#E3DED6] rounded px-2 py-0.5 text-[10px] text-[#77736B] font-mono text-center truncate">
                            {getDomainFromUrl(project.websiteUrl || `${project.title.toLowerCase().replace(/\s+/g, '')}.com`)}
                          </div>
                        </div>

                        {/* Preview Screenshot */}
                        <div className="relative aspect-16/10 bg-[#FAF6F1] overflow-hidden">
                          <img
                            src={project.mockupUrl}
                            alt={`${project.title.trim()} – ${project.category.trim()} screenshot`}
                            width={800}
                            height={500}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop';
                            }}
                          />
                          {project.showOnHome && (
                            <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#273C8B] text-white text-[10px] font-semibold shadow-sm">
                              <Star className="w-3 h-3 fill-current" />
                              {t.projects.topPick}
                            </span>
                          )}
                        </div>

                        {/* Card Details */}
                        <div className="p-5">
                          <div className="flex flex-wrap items-center gap-2 mb-2.5">
                            {renderStatusPill(project.status)}
                            <span className="text-[11px] text-[#77736B] font-mono truncate">
                              {localize(project.category)}
                            </span>
                          </div>

                          <h3 className="font-serif-display text-xl font-bold text-[#201F1B] mb-2 group-hover:text-[#273C8B] transition-colors">
                            {project.title}
                          </h3>

                          {project.awardText && (
                            <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#273C8B] mb-2">
                              <Trophy className="w-3.5 h-3.5 shrink-0" />
                              <span className="line-clamp-1">{localize(project.awardText)}</span>
                            </div>
                          )}

                          <p className="text-xs sm:text-sm text-[#77736B] leading-relaxed line-clamp-3 mb-4">
                            {localize(project.description)}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {project.featureTags.slice(0, 3).map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-0.5 rounded-md bg-[#FAF6F1] border border-[#E3DED6] text-[11px] font-medium text-[#201F1B]"
                              >
                                {localize(tag)}
                              </span>
                            ))}
                            {project.featureTags.length > 3 && (
                              <span className="px-2 py-0.5 rounded-md bg-[#FAF6F1] border border-[#E3DED6] text-[11px] font-medium text-[#273C8B]">
                                +{digits(project.featureTags.length - 3)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="px-5 pb-5 pt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveProjectModal(project);
                          }}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF6F1] border border-[#E3DED6] text-xs font-semibold text-[#201F1B] hover:bg-[#273C8B] hover:text-white hover:border-[#273C8B] transition-all cursor-pointer"
                        >
                          <span>{t.projects.viewDetails}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                        {project.websiteUrl && (
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${t.projects.visitLive}: ${project.title}`}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#273C8B] text-white hover:bg-[#1E2F70] transition-colors shrink-0"
                            title={t.projects.visitLive}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </motion.article>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </>
        )}

      </div>
    </section>
  );
};
