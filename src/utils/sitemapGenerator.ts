import { Project, Service, BlogPost, CompanyInfo } from '../types';

export interface SitemapEntry {
  loc: string;
  lastmod: string; // YYYY-MM-DD
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number; // 0.0 - 1.0
  category?: string;
  title?: string;
}

export interface GenerateSitemapOptions {
  baseUrl?: string;
  companyInfo?: CompanyInfo;
  projects?: Project[];
  services?: Service[];
  blogs?: BlogPost[];
}

/**
 * Format a Date object or date string into standard ISO YYYY-MM-DD format for sitemaps.
 */
export function formatSitemapDate(dateInput?: string | number | Date): string {
  try {
    if (!dateInput) {
      return new Date().toISOString().split('T')[0];
    }
    const d = new Date(dateInput);
    if (!isNaN(d.getTime())) {
      return d.toISOString().split('T')[0];
    }
    // Fallback if date is a string like "October 2026"
    return new Date().toISOString().split('T')[0];
  } catch {
    return new Date().toISOString().split('T')[0];
  }
}

/**
 * Normalizes a base URL string removing trailing slash
 */
function cleanBaseUrl(url?: string): string {
  if (!url) return 'https://moderninnovix.com';
  const trimmed = url.trim();
  return trimmed.endsWith('/') ? trimmed.slice(0, -1) : trimmed;
}

/**
 * Generate an array of dynamic Sitemap Entries based on current site sections and content.
 */
export function generateSitemapEntries(options: GenerateSitemapOptions = {}): SitemapEntry[] {
  const baseUrl = cleanBaseUrl(options.companyInfo?.website || options.baseUrl || 'https://moderninnovix.com');
  const today = formatSitemapDate();

  const entries: SitemapEntry[] = [];

  // 1. Core Top-Level Pages / Sections
  entries.push({
    loc: `${baseUrl}/`,
    lastmod: today,
    changefreq: 'daily',
    priority: 1.0,
    title: 'Home — Modern Innovix'
  });

  entries.push({
    loc: `${baseUrl}/#services`,
    lastmod: today,
    changefreq: 'weekly',
    priority: 0.9,
    title: 'Services & Capabilities'
  });

  entries.push({
    loc: `${baseUrl}/#projects`,
    lastmod: today,
    changefreq: 'weekly',
    priority: 0.9,
    title: 'Selected Projects & Portfolio'
  });

  entries.push({
    loc: `${baseUrl}/#about`,
    lastmod: today,
    changefreq: 'monthly',
    priority: 0.8,
    title: 'About Modern Innovix'
  });

  entries.push({
    loc: `${baseUrl}/#blogs`,
    lastmod: today,
    changefreq: 'daily',
    priority: 0.8,
    title: 'Insights & Technology Blog'
  });

  entries.push({
    loc: `${baseUrl}/#contact`,
    lastmod: today,
    changefreq: 'monthly',
    priority: 0.8,
    title: 'Start a Project / Contact'
  });

  // 2. Dynamic Services
  if (options.services && options.services.length > 0) {
    options.services.forEach((service) => {
      entries.push({
        loc: `${baseUrl}/#services?id=${encodeURIComponent(service.id)}`,
        lastmod: today,
        changefreq: 'weekly',
        priority: 0.85,
        category: 'Service',
        title: service.title
      });
    });
  }

  // 3. Dynamic Projects
  if (options.projects && options.projects.length > 0) {
    options.projects.forEach((project) => {
      entries.push({
        loc: `${baseUrl}/#projects?id=${encodeURIComponent(project.id)}`,
        lastmod: today,
        changefreq: 'weekly',
        priority: 0.85,
        category: 'Project',
        title: project.title
      });
    });
  }

  // 4. Dynamic Blog Articles
  if (options.blogs && options.blogs.length > 0) {
    options.blogs.forEach((blog) => {
      if (blog.published !== false) {
        entries.push({
          loc: `${baseUrl}/#blogs?id=${encodeURIComponent(blog.id)}`,
          lastmod: formatSitemapDate(blog.date),
          changefreq: 'weekly',
          priority: 0.8,
          category: 'Blog',
          title: blog.title
        });
      }
    });
  }

  return entries;
}

/**
 * Builds standard XML sitemap output string adhering to standard sitemap 0.9 XML schema
 */
export function buildSitemapXmlString(entries: SitemapEntry[]): string {
  const xmlLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"',
    '        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">'
  ];

  entries.forEach((entry) => {
    xmlLines.push('  <url>');
    xmlLines.push(`    <loc>${escapeXml(entry.loc)}</loc>`);
    xmlLines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
    xmlLines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
    xmlLines.push(`    <priority>${entry.priority.toFixed(2)}</priority>`);
    xmlLines.push('  </url>');
  });

  xmlLines.push('</urlset>');
  return xmlLines.join('\n');
}

/**
 * Escapes XML special characters for safety in text content/locs
 */
function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Download sitemap.xml directly in browser
 */
export function downloadSitemapFile(xmlString: string, filename = 'sitemap.xml'): void {
  const blob = new Blob([xmlString], { type: 'application/xml;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}

/**
 * Copy XML to Clipboard
 */
export async function copySitemapToClipboard(xmlString: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(xmlString);
    return true;
  } catch {
    return false;
  }
}
