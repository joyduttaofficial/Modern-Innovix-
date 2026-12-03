import React from 'react';
import { useData } from '../context/DataContext';
import { BookOpen, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeIn, StaggerContainer, StaggerItem } from './AnimatedSection';
import { AppLink } from './AppLink';
import { blogPath } from '../seo/meta.js';

export const BlogSection: React.FC = () => {
  const { blogs, navigate } = useData();

  const publishedBlogs = blogs.filter((b) => b.published);

  return (
    <section id="blogs" className="py-16 md:py-24 bg-[#FAF6F1] border-t border-[#E3DED6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <FadeIn direction="up">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-3">
                06 — INSIGHTS
              </div>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#201F1B] tracking-tight">
                Thoughts on technology & <span className="font-serif-display italic text-[#273C8B]">innovation.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#77736B] max-w-md">
              Perspectives, case studies, and practical guides on software engineering, AI, and modern web architecture.
            </p>
          </div>
        </FadeIn>

        {/* Blog Cards Grid */}
        <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publishedBlogs.map((blog) => (
            <StaggerItem key={blog.id} className="h-full">
              <motion.div
                whileHover={{
                  y: -6,
                  boxShadow: '0 20px 30px -10px rgba(39, 60, 139, 0.12)',
                  borderColor: '#273C8B',
                }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="bg-[#FDFDFB] border border-[#E3DED6] rounded-2xl overflow-hidden shadow-2xs transition-colors duration-300 flex flex-col justify-between h-full group cursor-pointer"
                onClick={() => navigate(blogPath(blog))}
              >
                <div>
                  {/* Image Container */}
                  <div className="relative aspect-16/10 overflow-hidden bg-[#FAF6F1]">
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop';
                      }}
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#273C8B] text-white text-xs font-semibold">
                      {blog.category}
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="p-6">
                    {/* Meta Row */}
                    <div className="flex items-center gap-3 text-xs text-[#77736B] font-mono mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {blog.readTime}
                      </span>
                      <span>·</span>
                      <span>{blog.isoDate ? <time dateTime={blog.isoDate}>{blog.date}</time> : blog.date}</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif-display text-xl font-bold text-[#201F1B] mb-3 group-hover:text-[#273C8B] transition-colors leading-snug">
                      <AppLink to={blogPath(blog)} onClick={(e) => e.stopPropagation()}>{blog.title}</AppLink>
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs sm:text-sm text-[#77736B] line-clamp-3 leading-relaxed mb-4">
                      {blog.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Action Button */}
                <div className="px-6 pb-6 pt-0">
                  <AppLink
                    to={blogPath(blog)}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Read article: ${blog.title}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF6F1] border border-[#E3DED6] text-xs font-semibold text-[#201F1B] group-hover:bg-[#273C8B] group-hover:text-white group-hover:border-[#273C8B] transition-all cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Article</span>
                  </AppLink>
                </div>

              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
};
