// Built-in blog posts. Plain JS so server.js can read them for sitemap and
// per-article metadata. Posts saved through the Admin panel (Firestore) are
// shown on the site in addition to these when Firestore returns them.

/** @type {import('../types').BlogPost[]} */
export const initialBlogs = [
  {
    id: "blog-1",
    title: "How AI-Powered Platforms Are Transforming Modern Education",
    category: "AI & EdTech",
    readTime: "4 min read",
    date: "October 2026",
    isoDate: "2026-10",
    shortDescription: "Exploring personalized learning assistants, automated interactive exercises, and how generative AI makes quality education accessible to everyone.",
    content: `Artificial intelligence is fundamentally revolutionizing how students absorb knowledge and how educators deliver personalized guidance. Traditional one-size-fits-all education often leaves students who learn at different paces behind.

With intelligent platforms like Shekhar Sathi AI, learning platforms can adapt in real time to student responses. Key breakthroughs include:
- Personalized study trajectories based on real-time comprehension scores
- Conversational AI tutors available 24/7 to clarify complex concepts
- Instant automated generation of practice quizzes and interactive flashcards

By pairing intuitive UI design with robust backend AI agents, educational technology is becoming more inclusive, interactive, and effective worldwide.`,
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    published: true
  },
  {
    id: "blog-2",
    title: "Building High-Performance Websites: React, Tailwind & Editorial UI",
    category: "Web Development",
    readTime: "5 min read",
    date: "September 2026",
    isoDate: "2026-09",
    shortDescription: "Why warm editorial typography, generous whitespace, and lightweight React architectures build trust faster than generic templates.",
    content: `In an era saturated with generic AI templates, visitors make subconscious trust evaluations within 50 milliseconds of landing on your website. High-end editorial web design blends typography, warm color palettes, and deliberate spatial math to create a lasting brand impression.

Key principles for modern corporate web engineering:
1. Editorial Typography Pairing: Combining elegant serif display headings with highly legible sans-serif body prose.
2. Zero-Pill & Metadata Discipline: Eliminating clutter and allowing clean unboxed copy to breathe.
3. Sub-200ms Micro-Interactions: Ensuring every button and interactive hover state responds instantly without layout shift.

At Modern Innovix, we combine these aesthetic principles with ultra-optimized React and Tailwind codebases to ensure fast load speeds and memorable brand experiences.`,
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    published: true
  },
  {
    id: "blog-3",
    title: "Streamlining Retail Operations with Modern Store Management",
    category: "Business Automation",
    readTime: "3 min read",
    date: "August 2026",
    isoDate: "2026-08",
    shortDescription: "How integrated POS, inventory tracking, and expense automation empower retail business owners to save time and increase profitability.",
    content: `Managing a retail store manually or across fragmented spreadsheets leads to stockouts, lost revenue, and untracked operational costs. A modern, centralized store management system brings real-time clarity to every transaction.

Essential components of a scalable retail system:
- Multi-branch inventory tracking with automated low-stock threshold alerts
- Unified Point of Sale (POS) supporting instant receipt generation and credit tracking
- Real-time expense and supplier ledger management
- Automated Profit & Loss financial reporting

Automating repetitive administrative tasks enables business owners to focus on customer experience and growth.`,
    imageUrl: "https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=800&auto=format&fit=crop",
    published: true
  }
];
