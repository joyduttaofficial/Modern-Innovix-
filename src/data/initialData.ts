import { Project, Service, BlogPost, FaqItem, Statistic, CompanyInfo } from '../types';

export const initialCompanyInfo: CompanyInfo = {
  name: "Modern Innovix",
  logoUrl: "/assets/aistudio/Untitled_Design__2_-removebg-preview_23da3fbe.png",
  tagline: "Innovative Software. Smarter Business. Better Future.",
  altHeroMessage: "Building Smarter Businesses Through Technology",
  brandPositioning: "Modern Innovix is a technology company specializing in custom software development, web applications, ERP solutions, and digital transformation for businesses.",
  email: "contact@moderninnovix.com",
  phone: "+880 1700-000000",
  whatsapp: "+880 1700-000000",
  location: "Jashore, Bangladesh",
  website: "https://moderninnovix.com",
  facebook: "https://facebook.com/moderninnovix",
  linkedin: "https://linkedin.com/company/moderninnovix",
  instagram: "https://instagram.com/moderninnovix",
  youtube: "https://youtube.com/@moderninnovix",
  heroHeadline: "Innovative Software. Smarter Business.",
  heroHighlightWord: "Better Future.",
  heroSubheadline: "Modern Innovix is a premier technology company in Bangladesh specializing in custom software development, web applications, ERP systems, and digital transformation.",
  founderName: "Joy Dutta",
  founderTitle: "Founder, Modern Innovix",
  founderBio: "Modern Innovix was founded by Joy Dutta, an technology leader specializing in software development, web engineering, and business automation. Driven by the belief that technology can create meaningful opportunities when developed with purpose, he leads Modern Innovix to deliver high-impact digital solutions for businesses in Bangladesh and globally.",
  founderImageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
  aboutImageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
};

export const initialProjects: Project[] = [
  {
    id: "project-1",
    title: "Shekhar Sathi AI",
    category: "AI | EdTech | Learning Platform",
    description: "An AI-powered personal learning platform designed to make education more accessible through personalized lessons, language learning, interactive exercises and intelligent learning assistance.",
    fullDescription: "Shekhar Sathi AI turns complex educational curricula into engaging, interactive step-by-step lessons. Built with advanced AI agents, it adapts dynamically to each student's learning speed, providing instant conversational tutor feedback, automated quiz generation, and personalized study paths for K-12 and university learners.",
    featureTags: ["Artificial Intelligence", "EdTech", "Language Learning", "Personalized Education"],
    status: "Live",
    mockupUrl: "/assets/aistudio/image_a4433d04.png", // Shikhi AI screenshot reference
    awardText: "National AI Innovation Showcase Participant"
  },
  {
    id: "project-2",
    title: "Next Blood BD",
    category: "HealthTech | Social Impact | Web Platform",
    websiteUrl: "https://nextbloodbd.com/",
    description: "A digital blood donor connection platform designed to connect blood donors with people in need, making emergency blood donation support more accessible.",
    fullDescription: "Next Blood BD bridges the critical gap between blood seekers and voluntary blood donors across Bangladesh. Featuring location-based donor search, emergency SMS alerts, verified donor badges, and seamless request routing, the platform facilitates life-saving connections in real time during emergency health crises.",
    featureTags: ["Blood Donation", "Social Impact", "Web Platform", "Community Technology"],
    status: "Live",
    mockupUrl: "/assets/aistudio/image_984c8365.png" // Screenshot reference
  },
  {
    id: "project-3",
    title: "Modern Store Management",
    category: "Business Software | Management System",
    description: "A business management solution designed for retail businesses to manage inventory, sales, expenses, suppliers, employee information and financial activities from one platform.",
    fullDescription: "Modern Store Management gives retail owners and chain managers complete operational visibility. Features include multi-branch barcode inventory tracking, point-of-sale (POS) terminal, automated profit & loss reporting, supplier credit management, and real-time expense analytics.",
    featureTags: ["Inventory Management", "Business Automation", "Accounting", "Retail Management"],
    status: "Live",
    mockupUrl: "https://images.unsplash.com/photo-1556742049-0a670f4a45a1?q=80&w=1200&auto=format&fit=crop"
  }
];

export const initialServices: Service[] = [
  {
    id: "service-1",
    number: "01",
    title: "Custom Software Development",
    subtitle: "Enterprise Engineering & Cloud SaaS Systems",
    description: "Business-specific software, workflow automation, inventory & POS platforms, and scalable enterprise web apps.",
    fullDescription: "We engineer bespoke software systems tailored precisely to your company's operational requirements. From complex multi-tenant SaaS products and internal management portals to automated inventory engines and microservice APIs, our solutions are built for speed, security, and effortless scalability.",
    features: [
      "Enterprise SaaS & Custom Portal Engineering",
      "Automated Workflow & Inventory Engines",
      "Secure REST / GraphQL API Systems",
      "Cloud Database Architecture & Optimization",
      "Role-Based Access Control (RBAC) & Security",
      "Real-time Analytics & Business Intelligence"
    ],
    benefits: [
      "Eliminates manual operational bottlenecks & saves up to 40 hours per week",
      "Centralizes business data across web and mobile in real-time",
      "High reliability with 99.9% uptime architecture",
      "Custom tailored to match your exact business logic"
    ],
    techStack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Firebase", "Docker", "Tailwind CSS"],
    estimatedTimeline: "4 – 8 Weeks Average Project Duration",
    processSteps: [
      { stepNumber: "01", title: "Discovery & Blueprint", description: "In-depth analysis of business workflows, data architecture, and user personas." },
      { stepNumber: "02", title: "System Architecture & UX Design", description: "Designing database schemas, API specs, wireframes, and modern editorial interfaces." },
      { stepNumber: "03", title: "Agile Software Development", description: "Rapid sprint development with continuous test coverage and milestone reviews." },
      { stepNumber: "04", title: "QA Testing & Security Audit", description: "Comprehensive stress testing, vulnerability scanning, and device audit." },
      { stepNumber: "05", title: "Deployment & Support", description: "Seamless cloud deployment, database migration, and ongoing maintenance." }
    ],
    iconName: "Code2"
  },
  {
    id: "service-2",
    number: "02",
    title: "Website & Product Development",
    subtitle: "High-Performance Modern Web Platforms",
    description: "Ultra-fast, responsive, and SEO-optimized web applications designed to captivate visitors and convert clients.",
    fullDescription: "We craft high-impact modern websites and web applications engineered for lightning-fast performance, conversion, and visual prestige. Utilizing modern React, Vite, and clean Jamstack architecture, we deliver sub-200ms loading speeds and flawless responsive design across mobile, tablet, and desktop viewports.",
    features: [
      "High-Conversion Editorial Landing Pages",
      "Corporate Websites & Portfolio Platforms",
      "Dynamic Admin Content Management (CMS)",
      "Technical SEO & Schema Structured Data",
      "Cross-Device Responsive Design",
      "Ultra-Fast Jamstack Architecture"
    ],
    benefits: [
      "Boosts organic Google search rank with sub-200ms page loads",
      "Elevates brand authority with high-end editorial UI design",
      "Seamless CMS updating from any device anywhere",
      "Zero clutter with crisp performance scores"
    ],
    techStack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Firestore", "Dynamic XML Sitemap"],
    estimatedTimeline: "2 – 4 Weeks Average Project Duration",
    processSteps: [
      { stepNumber: "01", title: "Brand & Content Strategy", description: "Understanding your target audience, copy hierarchy, and conversion goals." },
      { stepNumber: "02", title: "UI/UX Editorial Prototyping", description: "Crafting distinct visual layouts with warm color math and typography balance." },
      { stepNumber: "03", title: "Frontend Engineering", description: "Building responsive React & Tailwind codebases optimized for all screens." },
      { stepNumber: "04", title: "SEO & Speed Hardening", description: "Implementing OpenGraph tags, schema markup, and cache optimization." },
      { stepNumber: "05", title: "Live Launch", description: "Configuring domain DNS, SSL certificates, and search engine indexation." }
    ],
    iconName: "Globe"
  },
  {
    id: "service-3",
    number: "03",
    title: "AI Solutions & Automation",
    subtitle: "Generative AI Platforms & Multi-Agent Systems",
    description: "LLM integration, automated document processing, conversational learning assistants, and smart AI workflows.",
    fullDescription: "Harness the transformative power of modern LLMs and agentic AI to automate workflows and elevate user experiences. We design customized AI engines like Shekhar Sathi AI, intelligent document parser bots, automated customer service routing, and personalized recommendation systems.",
    features: [
      "Generative AI & LLM API Integration",
      "Conversational AI Tutors & Support Assistants",
      "Intelligent Document OCR & Data Extraction",
      "Automated Multi-Agent Workflows",
      "Personalized Recommendation Systems",
      "Retrieval-Augmented Generation (RAG)"
    ],
    benefits: [
      "Automates 80% of routine customer service inquiries",
      "Transforms static data into actionable interactive AI responses",
      "Custom grounded AI responses tailored to your company documents",
      "Scales operations 24/7 without growing headcount"
    ],
    techStack: ["Google GenAI SDK", "Gemini 2.5 Pro / Flash", "Node.js", "Python", "Vector Databases", "React"],
    estimatedTimeline: "3 – 6 Weeks Average Project Duration",
    processSteps: [
      { stepNumber: "01", title: "AI Opportunity Mapping", description: "Identifying high-ROI workflows suitable for AI automation or LLM augmentation." },
      { stepNumber: "02", title: "Data Architecture & Grounding", description: "Structuring knowledge sources, prompt vectors, and fine-tuning parameters." },
      { stepNumber: "03", title: "Model & Agent Integration", description: "Building custom agent pipelines with real-time streaming and tool calls." },
      { stepNumber: "04", title: "Safety & Accuracy Evaluation", description: "Testing AI output accuracy, preventing hallucinations, and enforcing constraints." },
      { stepNumber: "05", title: "Production Monitoring", description: "Deploying production AI endpoints with latency and usage telemetry." }
    ],
    iconName: "Sparkles"
  }
];

export const initialStatistics: Statistic[] = [
  { id: "stat-1", value: "15+", label: "Projects Delivered", description: "Successfully shipped web platforms, AI tools, and custom software systems.", visible: true },
  { id: "stat-2", value: "4+", label: "Years of Experience", description: "Dedicated engineering excellence and software craftsmanship.", visible: true },
  { id: "stat-3", value: "10+", label: "Happy Clients", description: "Trusted by founders, startups, and growing enterprises.", visible: true },
  { id: "stat-4", value: "24/7", label: "Support & Maintenance", description: "Around-the-clock system monitoring, updates, and assistance.", visible: true }
];

export const initialFaqs: FaqItem[] = [
  {
    id: "faq-1",
    question: "What services does Modern Innovix provide?",
    answer: "Modern Innovix specializes in Custom Software Development, Modern Website Development, WordPress & E-commerce, AI Solutions & LLM Integration, Digital Marketing, Technical SEO, and Graphic Design & Branding."
  },
  {
    id: "faq-2",
    question: "How can I start a project?",
    answer: "You can click the 'Start a Project' button on our website to fill out our Project Inquiry form, or reach out directly via Email at contact@moderninnovix.com or WhatsApp. Our team will review your requirements and schedule an initial consultation."
  },
  {
    id: "faq-3",
    question: "How long does a website or software project take?",
    answer: "Project timelines vary based on scope. Standard business websites typically take 2–4 weeks, while complex custom web applications and AI platforms take 6–12 weeks. We provide a detailed project schedule during our discovery phase."
  },
  {
    id: "faq-4",
    question: "Do you work with international clients?",
    answer: "Yes! Modern Innovix serves clients in Bangladesh and across the globe including North America, Europe, the Middle East, and Asia. We manage international collaboration seamlessly via asynchronous tools, video calls, and direct messaging."
  },
  {
    id: "faq-5",
    question: "Can you develop customized business software?",
    answer: "Absolutely. Tailored business software is one of our core competencies. We design and build custom inventory management systems, POS platforms, ERP portals, and automated business workflows tailored precisely to your operational needs."
  },
  {
    id: "faq-6",
    question: "Do you provide maintenance and support?",
    answer: "Yes, we offer ongoing 24/7 technical support, server maintenance, security updates, feature enhancements, and bug fixes to ensure your software remains fast, secure, and fully operational."
  },
  {
    id: "faq-7",
    question: "How can I get a project quotation?",
    answer: "Simply submit your project details and estimated budget range through our 'Start a Project' form. We evaluate your requirements and deliver a transparent, itemized proposal within 24 hours."
  }
];

export const initialBlogs: BlogPost[] = [
  {
    id: "blog-1",
    title: "How AI-Powered Platforms Are Transforming Modern Education",
    category: "AI & EdTech",
    readTime: "4 min read",
    date: "October 2026",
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
    shortDescription: "Why warm editorial typography, generous whitespace, and lightweight React architectures build trust faster than generic templates.",
    content: `In an era saturated with generic AI templates, visitors make subconscious trust evaluations within 50 milliseconds of landing on your website. High-end editorial web design blends typography, warm color palettes, and deliberate spatial math to create a lasting brand impression.

Key principles for modern corporate web engineering:
1. Editorial Typography Pairing: Combining elegant serif display headings with highly legible sans-serif body prose.
2. Zero-Pill & Metadata Discipline: Eliminating clutter and allowing clean unboxed copy to breathe.
3. Sub-200ms Micro-Interactions: Ensuring every button and interactive hover state responds instantly without layout layout shift.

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
