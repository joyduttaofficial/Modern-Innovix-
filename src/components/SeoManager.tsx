import React, { useEffect } from 'react';
import { useData } from '../context/DataContext';

export const SeoManager: React.FC = () => {
  const { currentPage, companyInfo } = useData();

  useEffect(() => {
    let title = 'Modern Innovix — Software Development & IT Solutions Company Bangladesh';
    let description = 'Modern Innovix is a premier software company in Jashore, Bangladesh providing custom software, AI platforms, ERP systems, website development, and digital solutions.';

    switch (currentPage) {
      case 'home':
        title = 'Modern Innovix — Software Development & IT Solutions Company Bangladesh';
        description = 'Innovating Today, Empowering Tomorrow. Modern Innovix builds custom software, AI platforms, and modern web solutions to simplify business operations.';
        break;
      case 'services':
        title = 'Services & Digital Solutions — Modern Innovix';
        description = 'Explore Modern Innovix services: Custom Software, ERP & Business Management, Website Development, AI Solutions, Digital Marketing, and SEO.';
        break;
      case 'projects':
        title = 'Selected Works & Case Studies — Modern Innovix Portfolio';
        description = 'Discover digital products and platforms built by Modern Innovix, including Shekhar Sathi AI, Next Blood BD, and Modern Store Management.';
        break;
      case 'about':
        title = 'About Modern Innovix — Software Company in Jashore, Bangladesh (Joy Dutta)';
        description = 'Learn about Modern Innovix, founded by Joy Dutta in Jashore, Bangladesh. Discover our mission, vision, 5-step methodology, and commitment to innovation.';
        break;
      case 'blogs':
        title = 'Insights & Technology Blog — Modern Innovix';
        description = 'Read practical guides and perspectives on software engineering, AI platform development, web performance, and business automation.';
        break;
      case 'contact':
        title = 'Start a Project / Contact — Modern Innovix';
        description = 'Have an idea? Let’s build it. Contact Modern Innovix or submit a project brief to receive a customized quotation within 24 hours.';
        break;
    }

    document.title = title;

    // Update Meta Description
    let metaDescriptionEl = document.querySelector('meta[name="description"]');
    if (metaDescriptionEl) {
      metaDescriptionEl.setAttribute('content', description);
    }

    // Update OpenGraph Title
    let ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) {
      ogTitleEl.setAttribute('content', title);
    }

    // Update OpenGraph Description
    let ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) {
      ogDescEl.setAttribute('content', description);
    }
  }, [currentPage, companyInfo]);

  return null;
};
