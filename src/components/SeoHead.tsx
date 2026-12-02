import React, { useEffect } from 'react';
import { useData } from '../context/DataContext';

export const SeoHead: React.FC = () => {
  const {
    companyInfo,
    currentPage,
    activeProjectModal,
    activeBlogModal
  } = useData();

  useEffect(() => {
    let title = `${companyInfo.name} | Software Development Company in Bangladesh`;
    let description = companyInfo.brandPositioning || "Modern Innovix provides custom software development, website design, ERP solutions, web applications, and innovative IT solutions to help businesses grow.";
    let canonicalUrl = `https://moderninnovix.com/#${currentPage}`;

    if (currentPage === 'home') {
      canonicalUrl = 'https://moderninnovix.com/';
    }

    // Active Modal Overrides
    if (activeProjectModal) {
      title = `${companyInfo.name} | ${activeProjectModal.title}`;
      description = activeProjectModal.description || activeProjectModal.fullDescription;
    } else if (activeBlogModal) {
      title = `${companyInfo.name} | ${activeBlogModal.title}`;
      description = activeBlogModal.shortDescription;
    } else {
      // Dynamic Page Titles with Brand Name Modern Innovix placed FIRST
      switch (currentPage) {
        case 'services':
          title = `${companyInfo.name} | Software & IT Solutions`;
          description = `Explore custom software development, web application engineering, ERP platforms, AI solutions, and digital transformation by ${companyInfo.name}.`;
          break;
        case 'projects':
          title = `${companyInfo.name} | Custom Software Development`;
          description = `Discover case studies and software solutions built by ${companyInfo.name}, including Shekhar Sathi AI, Next Blood BD, and Modern Store Management.`;
          break;
        case 'about':
          title = `${companyInfo.name} | About Our Company`;
          description = `Learn about Modern Innovix, our founder Joy Dutta, mission, vision, and IT solutions company based in Jashore, Bangladesh.`;
          break;
        case 'blogs':
          title = `${companyInfo.name} | Tech Insights & Articles`;
          description = `Read perspectives and technology articles on AI platforms, software engineering, business automation, and modern web architecture from ${companyInfo.name}.`;
          break;
        case 'contact':
          title = `${companyInfo.name} | Contact Us`;
          description = `Get in touch with Modern Innovix to request a custom software development quotation or consult with our engineering team in Bangladesh.`;
          break;
        default:
          title = `${companyInfo.name} | Software Development Company in Bangladesh`;
          description = `Modern Innovix provides custom software development, website design, ERP solutions, web applications, and innovative IT solutions to help businesses grow.`;
          break;
      }
    }

    // 1. Update Document Title
    document.title = title;

    // 2. Helper to set or create meta tag
    const setMetaTag = (selector: string, attribute: string, attrName: string, content: string) => {
      let element = document.querySelector(`meta[${selector}="${attrName}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(selector, attrName);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMetaTag('name', 'content', 'description', description);
    setMetaTag('property', 'content', 'og:title', title);
    setMetaTag('property', 'content', 'og:description', description);
    setMetaTag('property', 'content', 'og:site_name', companyInfo.name);
    setMetaTag('name', 'content', 'twitter:title', title);
    setMetaTag('name', 'content', 'twitter:description', description);

    // Update Canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 3. Inject Schema.org JSON-LD Structured Data
    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareCompany',
      name: companyInfo.name,
      alternateName: 'Modern Innovix Bangladesh',
      description: companyInfo.brandPositioning,
      url: companyInfo.website || 'https://moderninnovix.com',
      logo: 'https://moderninnovix.com/assets/aistudio/Untitled_Design__2_-removebg-preview_23da3fbe.png',
      telephone: companyInfo.phone,
      email: companyInfo.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Jashore',
        addressCountry: 'BD'
      },
      founder: {
        '@type': 'Person',
        name: companyInfo.founderName || 'Joy Dutta',
        jobTitle: 'Founder'
      },
      sameAs: [
        companyInfo.facebook,
        companyInfo.linkedin,
        companyInfo.instagram,
        companyInfo.youtube
      ].filter(Boolean)
    };

    let scriptElement = document.getElementById('jsonld-schema') as HTMLScriptElement | null;
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = 'jsonld-schema';
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    scriptElement.textContent = JSON.stringify(schemaData);

  }, [companyInfo, currentPage, activeProjectModal, activeBlogModal]);

  return null;
};
