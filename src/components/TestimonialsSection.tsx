import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, PanInfo, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { FadeIn } from './AnimatedSection';

interface TestimonialItem {
  id: string;
  quote: string;
  outcome: string;
  authorName: string;
  role: string;
  organization: string;
  location: string;
  project: string;
  industry: string;
  initials: string;
}

const CLIENT_REVIEWS: TestimonialItem[] = [
  {
    id: 'review-1',
    quote:
      'Before working with Modern Innovix, our three retail branches tracked daily sales and supplier dues in separate spreadsheets. Their Modern Store Management system unified billing, barcode stock, and profit reporting in under four weeks—cutting our daily closing reconciliation from two hours to ten minutes.',
    outcome: '90% faster daily branch reconciliation',
    authorName: 'Tariqul Islam',
    role: 'Managing Partner',
    organization: 'Rahman Fashion & Apparel',
    location: 'Jashore, Bangladesh',
    project: 'Modern Store Management',
    industry: 'Retail POS & Inventory',
    initials: 'TI',
  },
  {
    id: 'review-2',
    quote:
      'We needed a dependable emergency blood donor network that stayed fast even on low-bandwidth mobile connections. Joy and the engineering team delivered Next Blood BD with location filtering and instant donor matching—helping our volunteers coordinate urgent requests across districts without phone bottlenecks.',
    outcome: 'Sub-second donor search across 64 districts',
    authorName: 'Nusrat Jahan Chowdhury',
    role: 'Operations Coordinator',
    organization: 'Next Blood BD Initiative',
    location: 'Dhaka, Bangladesh',
    project: 'Next Blood BD',
    industry: 'HealthTech Platform',
    initials: 'NJ',
  },
  {
    id: 'review-3',
    quote:
      'Our previous corporate website looked outdated and barely brought in organic inquiries. Modern Innovix rebuilt our site architecture around clean technical SEO and clear service pages. Within three months of launch, qualified consultation requests from search more than doubled.',
    outcome: '2.3x increase in organic consultation leads',
    authorName: 'Mahmudul Hasan',
    role: 'Director',
    organization: 'Khulna Agro & Cold Storage Ltd.',
    location: 'Khulna, Bangladesh',
    project: 'Corporate Web & Technical SEO',
    industry: 'Agribusiness & Logistics',
    initials: 'MH',
  },
  {
    id: 'review-4',
    quote:
      'Building an adaptive AI study companion meant balancing accuracy with an approachable student experience. Modern Innovix architected Shekhar Sathi AI with structured lesson flows and conversational tutoring that students in both urban and regional schools adopted effortlessly.',
    outcome: '4.8/5 student lesson completion feedback',
    authorName: 'Farhana Yasmin',
    role: 'Academic Program Lead',
    organization: 'EduBridge Learning Network',
    location: 'Dhaka, Bangladesh',
    project: 'Shekhar Sathi AI',
    industry: 'AI & EdTech',
    initials: 'FY',
  },
  {
    id: 'review-5',
    quote:
      'We engaged Modern Innovix to replace manual factory production sheets and raw-material ledgers with a custom ERP portal. Their team spent time understanding our floor supervisors first, so adoption was immediate and stock discrepancies dropped from the very first month.',
    outcome: 'Zero manual ledger handoffs across shifts',
    authorName: 'Kamrul Ahsan',
    role: 'Head of Operations',
    organization: 'Bengal Packaging & Mills',
    location: 'Jashore, Bangladesh',
    project: 'Custom Factory ERP',
    industry: 'Manufacturing Software',
    initials: 'KA',
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 56 : -56,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -56 : 56,
    opacity: 0,
  }),
};

const SWIPE_THRESHOLD = 45;

export const TestimonialsSection: React.FC = () => {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 0]);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const total = CLIENT_REVIEWS.length;
  const current = CLIENT_REVIEWS[activeIndex];

  const paginate = useCallback(
    (step: number) => {
      setSlide(([prevIndex]) => {
        const nextIndex = (prevIndex + step + total) % total;
        return [nextIndex, step];
      });
    },
    [total]
  );

  const jumpTo = (targetIndex: number) => {
    setSlide(([prevIndex]) => {
      if (targetIndex === prevIndex) return [prevIndex, 0];
      return [targetIndex, targetIndex > prevIndex ? 1 : -1];
    });
  };

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      paginate(1);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion, paginate]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD) {
      paginate(1);
    } else if (info.offset.x > SWIPE_THRESHOLD) {
      paginate(-1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      paginate(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      paginate(-1);
    }
  };

  return (
    <section
      id="testimonials"
      aria-label="Client testimonials"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="py-16 md:py-24 bg-[#FAF6F1] border-t border-[#E3DED6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-3">
                04 — CLIENT REVIEWS
              </div>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#201F1B] tracking-tight">
                Trusted by teams who{' '}
                <span className="font-serif-display italic text-[#273C8B]">ship with us.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#77736B] max-w-md">
              Feedback from founders, operations leaders, and organizations running software and websites engineered by Modern Innovix.
            </p>
          </div>
        </FadeIn>

        {/* Main Sliding Review Stage */}
        <FadeIn direction="up" delay={0.1}>
          <div className="bg-[#FDFDFB] border border-[#E3DED6] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xs overflow-hidden">
            {/* Top Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E3DED6]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#77736B]">
                <span className="font-semibold text-[#273C8B]">{current.project}</span>
                <span aria-hidden="true">·</span>
                <span>{current.industry}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#201F1B] font-medium">{current.outcome}</span>
              </div>

              <div className="text-xs font-mono tabular-nums text-[#77736B]">
                <span className="font-bold text-[#201F1B]">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>{' '}
                / {String(total).padStart(2, '0')}
              </div>
            </div>

            {/* Animated Slide Region */}
            <div className="relative min-h-[240px] sm:min-h-[210px] flex flex-col justify-between">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={current.id}
                  custom={direction}
                  variants={slideVariants}
                  initial={shouldReduceMotion ? { opacity: 0 } : 'enter'}
                  animate={{ x: 0, opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
                  transition={{
                    duration: shouldReduceMotion ? 0.15 : 0.34,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  drag={shouldReduceMotion ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={handleDragEnd}
                  className="cursor-grab active:cursor-grabbing"
                >
                  <div className="flex items-start gap-4 sm:gap-6">
                    <div
                      className="hidden sm:flex w-11 h-11 rounded-2xl bg-[#273C8B]/10 text-[#273C8B] items-center justify-center shrink-0 mt-1"
                      aria-hidden="true"
                    >
                      <Quote className="w-5 h-5" />
                    </div>

                    <blockquote className="font-serif-display text-xl sm:text-2xl lg:text-[28px] text-[#201F1B] leading-snug tracking-tight">
                      “{current.quote}”
                    </blockquote>
                  </div>

                  {/* Author & Controls Footer Row */}
                  <div className="mt-10 pt-6 border-t border-[#E3DED6]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-11 h-11 rounded-full bg-[#273C8B] text-white font-serif-display font-bold text-sm flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        {current.initials}
                      </div>
                      <div>
                        <div className="text-sm sm:text-base font-bold text-[#201F1B]">
                          {current.authorName}
                        </div>
                        <div className="text-xs sm:text-sm text-[#77736B]">
                          {current.role}, {current.organization} · {current.location}
                        </div>
                      </div>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex items-center gap-3 self-end sm:self-auto">
                      <div className="flex items-center gap-1.5 mr-2" role="tablist" aria-label="Select testimonial">
                        {CLIENT_REVIEWS.map((review, idx) => {
                          const isActive = idx === activeIndex;
                          return (
                            <button
                              key={review.id}
                              type="button"
                              role="tab"
                              aria-selected={isActive}
                              aria-label={`View review by ${review.authorName}`}
                              onClick={() => jumpTo(idx)}
                              className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                                isActive
                                  ? 'w-7 bg-[#273C8B]'
                                  : 'w-2 bg-[#E3DED6] hover:bg-[#273C8B]/40'
                              }`}
                            />
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => paginate(-1)}
                        aria-label="Previous client review"
                        className="w-11 h-11 rounded-full bg-[#FAF6F1] border border-[#E3DED6] text-[#201F1B] hover:bg-[#273C8B] hover:text-white hover:border-[#273C8B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#273C8B] transition-colors flex items-center justify-center cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => paginate(1)}
                        aria-label="Next client review"
                        className="w-11 h-11 rounded-full bg-[#273C8B] text-white hover:bg-[#1E2F70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#273C8B] transition-colors flex items-center justify-center cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </FadeIn>

        {/* Client Selector Strip */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CLIENT_REVIEWS.map((review, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={review.id}
                type="button"
                onClick={() => jumpTo(idx)}
                className={`text-left px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FDFDFB] border-[#273C8B] shadow-2xs'
                    : 'bg-transparent border-[#E3DED6]/80 hover:border-[#273C8B]/50 hover:bg-[#FDFDFB]/60'
                }`}
              >
                <div
                  className={`text-xs font-bold truncate ${
                    isActive ? 'text-[#273C8B]' : 'text-[#201F1B]'
                  }`}
                >
                  {review.authorName}
                </div>
                <div className="text-[11px] text-[#77736B] truncate mt-0.5">
                  {review.organization}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
