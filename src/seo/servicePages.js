// Dedicated service pages. Each page lives at /services/<slug>.
// Content is written to be specific to each service; avoid copying text
// between pages. Project examples only reference real Modern Innovix work.

export const PROJECTS = {
  posPro: { name: 'Modern POS Pro', url: 'https://mlf-erp.vercel.app/', note: 'point-of-sale and business management software' },
  clothStore: { name: 'Cloth Store Management POS Software', url: 'https://modern-shop-n6ui.vercel.app', note: 'POS and stock management for a clothing retailer' },
  smartNagorik: { name: 'Smart Nagorik', url: 'https://smartnagorik.vercel.app', note: 'citizen service web platform' },
  shekharSathi: { name: 'Shekhar Sathi AI', url: 'https://sathi-gray.vercel.app/', note: 'AI-powered learning platform' },
  nextBlood: { name: 'Next Blood BD', url: 'https://www.nextbloodbd.com/', note: 'blood donor connection platform' },
};

export const SERVICE_PAGES = [
  {
    slug: 'custom-software-development',
    navTitle: 'Custom Software Development',
    group: 'Software',
    title: 'Custom Software Development in Bangladesh | Modern Innovix',
    description: 'Custom software built around how your business works: web apps, portals, automation and integrations. Developed by Modern Innovix in Jashore, Bangladesh.',
    h1: 'Custom Software Development in Bangladesh',
    keyword: 'custom software development Bangladesh',
    secondary: ['software development company in Bangladesh', 'software company in Jashore', 'business automation software', 'web application development'],
    intro: [
      'Off-the-shelf software makes you change the way you work to fit the tool. Custom software does the opposite: we study your workflow first, then build a system that fits it, whether that is an internal portal, a customer-facing web application or an automation that removes a repetitive manual task.',
      'Modern Innovix is a software development company based in Jashore, Bangladesh. We work with local businesses and with clients abroad, and we handle the full cycle from requirements to deployment and support.',
    ],
    sections: [
      {
        h2: 'What we build',
        bullets: [
          'Business web applications and internal admin portals',
          'Workflow automation that replaces spreadsheets and paper forms',
          'Customer portals, booking and request management systems',
          'Integrations between your existing tools through APIs',
          'Dashboards and reports that pull your data into one place',
          'AI features such as assistants and document processing, where they genuinely help',
        ],
      },
      {
        h2: 'How a project runs',
        paragraphs: [
          'We start with a discovery conversation to understand the problem, the people who will use the system and the data it needs to handle. From that we write a scope with features, priorities and a timeline you can review before development begins.',
          'Development happens in short milestones. You see working software early, give feedback, and we adjust before moving on. Before launch we test on real devices and with realistic data, then deploy and hand over documentation and admin access.',
        ],
      },
      {
        h2: 'Technology',
        paragraphs: [
          'We mainly build with React, TypeScript, Node.js and cloud databases such as Firebase and PostgreSQL. We choose the stack based on your needs, budget and who will maintain the system later, not on trends.',
        ],
      },
    ],
    benefits: [
      'Software that follows your process instead of forcing a new one',
      'You own the system and its data',
      'Room to add features as the business grows',
      'One team responsible for design, development and support',
    ],
    examples: ['smartNagorik', 'shekharSathi', 'posPro'],
    faqs: [
      { q: 'How much does custom software cost in Bangladesh?', a: 'Cost depends on the number of features, user roles, integrations and how complex the business rules are. After a short discovery call we send a written, itemised quotation so you know the scope before committing.' },
      { q: 'How long does development take?', a: 'A focused business tool can be ready in a few weeks; larger systems with many modules take longer. We agree on milestones up front and you see working software at each one.' },
      { q: 'Do you work with clients outside Bangladesh?', a: 'Yes. We work remotely with international clients using video calls, shared project boards and regular progress updates.' },
      { q: 'Will you support the software after launch?', a: 'Yes. We offer ongoing maintenance for bug fixes, security updates and new features.' },
    ],
    related: ['erp-software-development', 'website-development', 'inventory-management-software'],
  },
  {
    slug: 'erp-software-development',
    navTitle: 'ERP & Business Management Software',
    group: 'Software',
    title: 'ERP & Business Management Software in Bangladesh | Modern Innovix',
    description: 'ERP and business management software that connects sales, purchases, stock, accounts and HR in one system. Built to fit Bangladeshi businesses.',
    h1: 'ERP & Business Management Software',
    keyword: 'ERP software Bangladesh',
    secondary: ['business management software', 'ERP software development', 'accounting and HR software', 'company management system'],
    intro: [
      'As a business grows, information ends up scattered: sales in one register, purchases in another file, salaries in a notebook and stock counted by hand. An ERP (Enterprise Resource Planning) system brings those records into one place so every department works from the same, current numbers.',
      'We build ERP and business management software in modules, so you can start with the parts that hurt most today and add the rest later.',
    ],
    sections: [
      {
        h2: 'Common ERP modules',
        bullets: [
          'Sales, quotations, invoices and customer accounts',
          'Purchases, suppliers and payables',
          'Inventory and warehouse stock across branches',
          'Accounts, expenses, cash and bank records',
          'Employees, attendance and payroll',
          'Reports for owners and managers, with role-based access',
        ],
      },
      {
        h2: 'Built around your business, not a template',
        paragraphs: [
          'Generic ERP products often need heavy configuration and still miss local practices such as due (baki) tracking, mixed cash and mobile banking payments, or VAT rules specific to your trade. Because we develop the system for you, those rules are part of the design from the start.',
          'We also plan data migration from your existing spreadsheets or software, and train your staff so the new system is actually used.',
        ],
      },
    ],
    benefits: [
      'One source of truth for sales, stock and accounts',
      'Faster month-end reporting with fewer manual errors',
      'Access control so each employee sees only what they need',
      'Modules can be added as the business grows',
    ],
    examples: ['posPro', 'clothStore'],
    faqs: [
      { q: 'Is ERP only for large companies?', a: 'No. Small and medium businesses benefit too, especially when they start with the two or three modules they need most and expand later.' },
      { q: 'Can the ERP work across multiple branches?', a: 'Yes. A web-based ERP lets each branch record its own transactions while owners see combined reports in real time.' },
      { q: 'Can you move our existing data into the new system?', a: 'Yes. We review your current records, clean them where needed and import them before go-live.' },
    ],
    related: ['inventory-management-software', 'pos-software-development', 'factory-management-software'],
  },
  {
    slug: 'inventory-management-software',
    navTitle: 'Inventory Management Software',
    group: 'Software',
    title: 'Inventory Management Software in Bangladesh | Modern Innovix',
    description: 'Inventory management software to track stock, purchases, transfers and low-stock alerts across shops and warehouses. Custom-built in Jashore, Bangladesh.',
    h1: 'Inventory Management Software',
    keyword: 'inventory management software Bangladesh',
    secondary: ['stock management software', 'warehouse management system', 'inventory software for retail', 'barcode inventory system'],
    intro: [
      'Running out of a best-selling item, or discovering expired or missing stock during a count, costs money. Inventory management software records every item that comes in, moves between locations or goes out, so you always know what you have and where it is.',
      'We build inventory systems for shops, wholesalers and warehouses, either on their own or as part of a POS or ERP system.',
    ],
    sections: [
      {
        h2: 'Key features',
        bullets: [
          'Product catalogue with variants such as size, colour and unit',
          'Barcode or QR code labels and scanning',
          'Stock in, stock out and transfers between branches',
          'Low-stock alerts and reorder lists',
          'Supplier records and purchase history',
          'Stock valuation and movement reports',
        ],
      },
      {
        h2: 'Who it suits',
        paragraphs: [
          'Retail shops, clothing and fashion stores, pharmacies, hardware and electronics shops, distributors and small warehouses. If your stock is counted in a notebook or spreadsheet today, a dedicated system usually pays for itself through fewer losses and faster counts.',
        ],
      },
    ],
    benefits: [
      'Know real stock levels at any time, per branch',
      'Fewer stockouts and less dead stock',
      'Faster, more accurate stock counts',
      'Purchase decisions based on actual sales data',
    ],
    examples: ['clothStore', 'posPro'],
    faqs: [
      { q: 'Can inventory software work with a POS?', a: 'Yes. When sales are recorded through a POS, stock is reduced automatically, so both systems stay in sync.' },
      { q: 'Do I need special hardware?', a: 'A computer or tablet with a browser is enough to start. Barcode scanners and label printers are optional and inexpensive.' },
      { q: 'Can it handle items with sizes and colours?', a: 'Yes. Variants such as size, colour or unit are tracked separately so you know exactly which ones are selling.' },
    ],
    related: ['pos-software-development', 'erp-software-development', 'custom-software-development'],
  },
  {
    slug: 'pos-software-development',
    navTitle: 'POS Software Development',
    group: 'Software',
    title: 'POS Software for Shops & Retail in Bangladesh | Modern Innovix',
    description: 'Point of sale (POS) software for shops and retail chains: fast billing, receipts, due tracking, stock sync and daily sales reports. Built by Modern Innovix.',
    h1: 'POS Software Development for Retail Businesses',
    keyword: 'POS software Bangladesh',
    secondary: ['point of sale software', 'retail POS system', 'shop billing software', 'POS software for clothing store'],
    intro: [
      'The counter is where your business earns money, so billing has to be quick and accurate. A point of sale (POS) system records each sale, prints or shares a receipt, updates stock and gives you a clear picture of the day’s takings.',
      'We have built POS systems for real retail businesses, including a clothing store, and we adapt each one to how the shop actually sells.',
    ],
    sections: [
      {
        h2: 'What our POS software handles',
        bullets: [
          'Fast billing with product search or barcode scanning',
          'Discounts, returns and exchanges',
          'Cash, card and mobile banking payment records',
          'Customer due (credit) tracking and payment history',
          'Automatic stock updates on every sale',
          'Daily, weekly and monthly sales and profit reports',
        ],
      },
      {
        h2: 'Single shop or multiple branches',
        paragraphs: [
          'A single shop can run the POS on one computer or tablet. For chains, each branch bills independently while the owner sees combined sales and stock from anywhere through a web dashboard.',
        ],
      },
    ],
    benefits: [
      'Shorter queues at the counter',
      'Accurate daily cash and sales totals',
      'Clear records of customer dues',
      'Stock that stays correct without manual updates',
    ],
    examples: ['clothStore', 'posPro'],
    faqs: [
      { q: 'Does the POS work on a tablet or phone?', a: 'Our POS systems are web-based and responsive, so they work on computers, tablets and phones with a modern browser.' },
      { q: 'Can it print receipts?', a: 'Yes. It can print to standard thermal receipt printers or share a digital receipt.' },
      { q: 'Can you add features specific to my shop?', a: 'Yes. Because the software is built for you, features such as custom discounts, membership cards or special reports can be added.' },
    ],
    related: ['inventory-management-software', 'erp-software-development', 'ecommerce-website-development'],
  },
  {
    slug: 'factory-management-software',
    navTitle: 'Factory Management Software',
    group: 'Software',
    title: 'Factory & Production Management Software | Modern Innovix',
    description: 'Factory management software for production orders, raw materials, workers and output tracking. Custom-built for manufacturers in Bangladesh.',
    h1: 'Factory Management Software for Manufacturers',
    keyword: 'factory management software Bangladesh',
    secondary: ['production management software', 'manufacturing ERP', 'garments factory software', 'raw material tracking'],
    intro: [
      'In a factory, small tracking gaps add up: raw material that cannot be accounted for, orders that run late without warning, or wages calculated from handwritten sheets. Factory management software records production from raw material to finished goods so managers can see problems while there is still time to act.',
      'Every factory runs differently, so we design the system around your production stages, units and reporting needs.',
    ],
    sections: [
      {
        h2: 'Typical modules',
        bullets: [
          'Buyer or customer orders and delivery deadlines',
          'Raw material purchase, issue and stock',
          'Production stages, daily output and wastage',
          'Worker attendance, piece-rate or salary calculation',
          'Finished goods stock and dispatch',
          'Management reports on output, cost and delays',
        ],
      },
      {
        h2: 'Planning the system with you',
        paragraphs: [
          'We begin by walking through your production flow with the people who run it. That shapes which data is captured at each stage and who enters it. We keep data entry simple so it works on the factory floor, and we can roll out in phases, starting with the stage that causes the most trouble.',
        ],
      },
    ],
    benefits: [
      'Clear view of each order’s progress',
      'Better control of raw material use and wastage',
      'More accurate wage and cost calculations',
      'Reports that support planning instead of guesswork',
    ],
    examples: [],
    faqs: [
      { q: 'Is this suitable for garments and textile factories?', a: 'Yes. Order tracking, material issue, production stages and piece-rate wages are common needs for garments and textile manufacturers, and the system can be shaped around them.' },
      { q: 'Can it connect with our accounts or ERP?', a: 'Yes. Factory modules can be part of a wider ERP or exchange data with your existing accounting software.' },
    ],
    related: ['erp-software-development', 'inventory-management-software', 'custom-software-development'],
  },
  {
    slug: 'website-development',
    navTitle: 'Website Development',
    group: 'Web',
    title: 'Website Development Company in Bangladesh | Modern Innovix',
    description: 'Fast, mobile-friendly business websites and web apps with clean design, SEO-ready structure and easy content updates. Website development from Jashore.',
    h1: 'Website Development Company in Bangladesh',
    keyword: 'website development company in Bangladesh',
    secondary: ['web development in Jashore', 'business website design', 'responsive website development', 'web application development'],
    intro: [
      'For most customers, your website is the first impression of your business. It should load quickly on a phone, explain clearly what you do and make it easy to contact you. We design and develop websites that do those things well.',
      'From a simple company website to a full web application with user accounts and an admin panel, we build with modern tools and keep performance and search visibility in mind from the start.',
    ],
    sections: [
      {
        h2: 'Types of websites we build',
        bullets: [
          'Company and corporate websites',
          'Landing pages for products, campaigns and events',
          'Portfolio and service business websites',
          'Web applications with logins, dashboards and admin panels',
          'Websites with a content management system so you can edit pages yourself',
        ],
      },
      {
        h2: 'What every website includes',
        bullets: [
          'Responsive layout tested on phones, tablets and desktops',
          'Search-friendly page structure, titles, descriptions and schema markup',
          'Optimised images and fast loading',
          'Contact forms, WhatsApp and map links',
          'HTTPS, domain and hosting setup guidance',
        ],
      },
    ],
    benefits: [
      'A professional presence that builds trust with new customers',
      'Pages structured to be understood by Google',
      'Easy updates without calling a developer for every change',
      'A foundation that can grow into a web application later',
    ],
    examples: ['nextBlood', 'smartNagorik', 'shekharSathi'],
    faqs: [
      { q: 'How long does it take to build a business website?', a: 'A standard business website usually takes a few weeks, depending on the number of pages and how quickly content and feedback are ready.' },
      { q: 'Will my website work well on mobile phones?', a: 'Yes. Every site we build is responsive and tested on mobile devices, which is where most visitors in Bangladesh browse.' },
      { q: 'Can I update the website myself?', a: 'Yes. We can include an admin panel or CMS so you can edit text, images and posts without coding.' },
    ],
    related: ['wordpress-website-development', 'ecommerce-website-development', 'seo-services'],
  },
  {
    slug: 'wordpress-website-development',
    navTitle: 'WordPress Website Development',
    group: 'Web',
    title: 'WordPress Website Development in Bangladesh | Modern Innovix',
    description: 'WordPress websites with custom design, essential plugins, security hardening and training, so you can manage content yourself. By Modern Innovix.',
    h1: 'WordPress Website Development',
    keyword: 'WordPress website development Bangladesh',
    secondary: ['WordPress developer in Bangladesh', 'WordPress website design', 'WordPress maintenance', 'WooCommerce website'],
    intro: [
      'WordPress powers a large share of the web because it is flexible and easy to manage once set up correctly. It is a good choice when you want to publish and edit content regularly without technical help.',
      'We set up WordPress websites with a clean design, only the plugins you actually need, and sensible security, then show your team how to manage pages and posts.',
    ],
    sections: [
      {
        h2: 'Our WordPress services',
        bullets: [
          'New WordPress websites with a custom or customised theme',
          'Redesigns of existing WordPress sites',
          'WooCommerce online shops',
          'Speed optimisation and plugin clean-up',
          'Security hardening, backups and updates',
          'Migration to new hosting or a new domain',
        ],
      },
      {
        h2: 'WordPress or a custom-built website?',
        paragraphs: [
          'WordPress is usually the better choice for content-heavy sites such as blogs, news, and service businesses that update pages often. A custom-built site suits projects with unusual functionality, strict performance goals or application-like features. We will recommend the option that fits your needs and budget, not the one that is easier for us.',
        ],
      },
    ],
    benefits: [
      'Edit pages, posts and images from a familiar dashboard',
      'Large ecosystem of themes and plugins',
      'Lower cost for content-focused websites',
      'Easy to extend with an online shop later',
    ],
    examples: [],
    faqs: [
      { q: 'Is WordPress secure?', a: 'WordPress is secure when kept up to date, with trusted plugins, strong logins and regular backups. We set these up and can maintain them for you.' },
      { q: 'Can you fix a slow WordPress site?', a: 'Yes. Common causes are heavy themes, too many plugins and unoptimised images. We audit the site and fix what is slowing it down.' },
    ],
    related: ['website-development', 'ecommerce-website-development', 'seo-services'],
  },
  {
    slug: 'ecommerce-website-development',
    navTitle: 'E-commerce Website Development',
    group: 'Web',
    title: 'E-commerce Website Development in Bangladesh | Modern Innovix',
    description: 'E-commerce websites with product catalogue, cart, order management, delivery options and local payment methods. Built by Modern Innovix, Jashore.',
    h1: 'E-commerce Website Development',
    keyword: 'e-commerce website development Bangladesh',
    secondary: ['online shop website', 'ecommerce website design', 'WooCommerce development', 'online store with bKash payment'],
    intro: [
      'Selling online through social media works up to a point, but orders get lost in messages and there is no clear record of stock or payments. An e-commerce website gives customers a proper catalogue to browse and gives you an organised system for orders, stock and delivery.',
    ],
    sections: [
      {
        h2: 'Features we commonly build',
        bullets: [
          'Product catalogue with categories, variants and search',
          'Cart, checkout and order tracking for customers',
          'Cash on delivery and online payment gateway integration',
          'Delivery charge rules by area',
          'Order, stock and customer management for the shop owner',
          'Product pages structured for Google search and social sharing',
        ],
      },
      {
        h2: 'Connected to your shop operations',
        paragraphs: [
          'If you also sell in a physical store, the online shop can share stock with your POS or inventory system so items sold in the shop are not oversold online.',
        ],
      },
    ],
    benefits: [
      'Take orders around the clock without manual messaging',
      'Organised order and delivery records',
      'Stock synced across online and offline sales',
      'Product pages that can be found through search',
    ],
    examples: ['clothStore'],
    faqs: [
      { q: 'Which payment methods can be added?', a: 'Cash on delivery is standard, and online payments can be added through a payment gateway that supports the methods your customers use.' },
      { q: 'Should I use WooCommerce or a custom store?', a: 'WooCommerce suits most small and medium shops. A custom store makes sense when you need special pricing, deep integration with your POS, or very large catalogues.' },
    ],
    related: ['pos-software-development', 'wordpress-website-development', 'digital-marketing'],
  },
  {
    slug: 'digital-marketing',
    navTitle: 'Digital Marketing',
    group: 'Marketing',
    title: 'Digital Marketing Agency in Bangladesh | Modern Innovix',
    description: 'Digital marketing for businesses in Bangladesh: social media, paid ads, content and analytics, planned around measurable goals. Modern Innovix, Jashore.',
    h1: 'Digital Marketing Services in Bangladesh',
    keyword: 'digital marketing agency in Bangladesh',
    secondary: ['digital marketing agency in Jashore', 'social media marketing', 'Facebook ads management', 'online marketing for small business'],
    intro: [
      'Digital marketing works best when it starts with a clear goal: more enquiries, more online orders or more visits to your shop. We plan campaigns around that goal, track the results and adjust based on what the numbers show.',
    ],
    sections: [
      {
        h2: 'What we offer',
        bullets: [
          'Social media page setup, content planning and posting',
          'Facebook, Instagram and Google ads setup and management',
          'Landing pages built for a specific campaign',
          'Analytics and conversion tracking setup',
          'Monthly reports explained in plain language',
        ],
      },
      {
        h2: 'Our approach',
        paragraphs: [
          'We first make sure your website and landing pages can convert visitors, because paid traffic to a weak page wastes budget. Then we start with small test campaigns, measure cost per enquiry or sale, and put more budget into what works.',
          'We do not promise specific follower counts or sales figures. We do promise transparent reporting so you always know where your money is going.',
        ],
      },
    ],
    benefits: [
      'Campaigns tied to real business goals',
      'Clear tracking of what each campaign delivers',
      'Website, design and marketing handled by one team',
    ],
    examples: [],
    faqs: [
      { q: 'How much should I spend on ads?', a: 'It depends on your goals and market. We usually recommend starting with a modest test budget, measuring results, then scaling what performs.' },
      { q: 'How soon will I see results?', a: 'Paid ads can bring traffic quickly, while organic social media and SEO build over months. We set realistic expectations for each channel at the start.' },
    ],
    related: ['seo-services', 'graphic-design', 'website-development'],
  },
  {
    slug: 'seo-services',
    navTitle: 'SEO Services',
    group: 'Marketing',
    title: 'SEO Services in Bangladesh | Modern Innovix, Jashore',
    description: 'SEO services in Bangladesh: technical audits, on-page optimisation, local SEO and Google Search Console setup, following Google’s guidelines.',
    h1: 'SEO Services in Bangladesh',
    keyword: 'SEO services in Bangladesh',
    secondary: ['SEO company in Jashore', 'local SEO Bangladesh', 'technical SEO audit', 'Google Business Profile optimisation'],
    intro: [
      'Search engine optimisation (SEO) helps the right people find your business on Google when they search for what you offer. Good SEO is a mix of a technically sound website, genuinely useful content and consistent business information across the web.',
      'We follow Google’s Search Essentials. No one can honestly guarantee a first-page ranking, and we never use tactics that put your site at risk.',
    ],
    sections: [
      {
        h2: 'SEO services we provide',
        bullets: [
          'Technical SEO audit: crawling, indexing, speed, mobile usability and errors',
          'On-page optimisation: titles, descriptions, headings, internal links and images',
          'Structured data (schema markup) for organisation, local business, services and articles',
          'Local SEO for businesses that serve customers in a specific city or area',
          'Google Search Console and Google Analytics 4 setup',
          'Keyword research and content planning',
        ],
      },
      {
        h2: 'Local SEO for Bangladeshi businesses',
        paragraphs: [
          'If customers come to you or you serve a particular city, local search matters. We help keep your business name, address and phone number consistent, set up and improve your Google Business Profile, and create location-relevant content without inventing fake branches or addresses.',
        ],
      },
    ],
    benefits: [
      'Steady, long-term traffic that does not stop when ad spend stops',
      'A website search engines can crawl and understand',
      'Monthly reporting from Search Console data',
    ],
    examples: [],
    faqs: [
      { q: 'How long does SEO take to show results?', a: 'Technical fixes can be picked up within weeks, but meaningful ranking improvements usually take several months and depend on competition and content.' },
      { q: 'Can you guarantee a #1 ranking on Google?', a: 'No. Nobody controls Google’s rankings. We focus on the work that improves your chances: technical quality, useful content and trustworthy information.' },
      { q: 'Do you do local SEO for Jashore businesses?', a: 'Yes. We help local businesses with Google Business Profile, consistent contact details and locally relevant content.' },
    ],
    related: ['digital-marketing', 'website-development', 'wordpress-website-development'],
  },
  {
    slug: 'graphic-design',
    navTitle: 'Graphic Design',
    group: 'Marketing',
    title: 'Graphic Design Services in Bangladesh | Modern Innovix',
    description: 'Graphic design for brands and businesses: logos, brand identity, social media graphics, print materials and UI design. Modern Innovix, Jashore.',
    h1: 'Graphic Design Services',
    keyword: 'graphic design services Bangladesh',
    secondary: ['logo design Bangladesh', 'brand identity design', 'social media post design', 'UI UX design'],
    intro: [
      'Consistent, well-made design makes a business look trustworthy before anyone reads a word. We design visual material that matches across your website, social media and printed items, so customers recognise your brand wherever they see it.',
    ],
    sections: [
      {
        h2: 'Design services',
        bullets: [
          'Logo design and brand identity guidelines',
          'Social media post and ad creatives',
          'Business cards, flyers, brochures and banners',
          'Website and app interface (UI) design',
          'Presentation and pitch deck design',
        ],
      },
      {
        h2: 'Working together',
        paragraphs: [
          'We start with a short brief about your business, audience and the style you like or dislike. We share initial concepts, refine the chosen direction with your feedback and deliver final files in the formats you need for print and web.',
        ],
      },
    ],
    benefits: [
      'A recognisable, consistent brand',
      'Files ready for both print and digital use',
      'Design that fits your website and marketing',
    ],
    examples: [],
    faqs: [
      { q: 'What files will I receive?', a: 'You receive final designs in standard formats such as PNG, JPG and PDF, plus editable or vector files where relevant, such as for logos.' },
      { q: 'How many revisions are included?', a: 'The number of revision rounds is agreed in the quotation before work begins, so expectations are clear on both sides.' },
    ],
    related: ['digital-marketing', 'website-development', 'seo-services'],
  },
];

export const SERVICE_GROUPS = ['Software', 'Web', 'Marketing'];

export function getServicePage(slug) {
  return SERVICE_PAGES.find((s) => s.slug === slug) || null;
}
