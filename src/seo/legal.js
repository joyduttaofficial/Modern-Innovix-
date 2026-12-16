// Text of the legal pages. Plain JS so the React pages, the Markdown
// versions served to agents and llms.txt all use the same words.
// Review with a legal adviser before relying on these pages, and update them
// when the website's forms, tracking or services change.
import { BUSINESS, SITE_URL } from './business.js';

/**
 * Each section: { h2, paragraphs?: string[], items?: { label?: string, text: string }[] }
 */
export const LEGAL_PAGES = {
  privacy: {
    path: '/privacy-policy',
    h1: 'Privacy Policy',
    updated: '3 December 2026',
    intro: `This policy explains how ${BUSINESS.legalName} handles information submitted through moderninnovix.com.`,
    sections: [
      {
        h2: 'Information we collect',
        items: [
          { label: 'Project enquiry form', text: 'your name, email address, phone number, company, the service you are interested in, budget range and project details.' },
          { label: 'Newsletter sign-up', text: 'your email address.' },
          { label: 'Direct contact', text: 'anything you send us by email, phone or WhatsApp.' },
          { label: 'Browser storage', text: "the website stores some content in your browser's local storage so pages load faster on return visits. This stays on your device." },
        ],
      },
      {
        h2: 'How we use it',
        paragraphs: [
          'We use enquiry and contact details only to reply to you, prepare quotations and deliver the services you ask for. We use newsletter emails only to send updates you subscribed to. We do not sell your personal information.',
        ],
      },
      {
        h2: 'Where it is stored',
        paragraphs: [
          'Form submissions are stored in Google Firebase (Cloud Firestore). The website is hosted by Hostinger. These providers process data on our behalf under their own security and privacy terms.',
        ],
      },
      {
        h2: 'Advertising and analytics',
        paragraphs: [
          'The website shows Google AdSense advertising. Google and its partners may use cookies to show ads based on your visits to this and other websites. You can manage personalised advertising at https://adssettings.google.com.',
          "If we enable Google Analytics, it collects anonymous usage information such as pages visited and device type to help us improve the website. You can block it with your browser's privacy settings or extensions.",
        ],
      },
      {
        h2: 'Your choices',
        paragraphs: [
          'You can ask us to show, correct or delete the personal information you have sent us, or to unsubscribe you from the newsletter, by contacting us using the details below.',
        ],
      },
    ],
  },
  terms: {
    path: '/terms-of-service',
    h1: 'Terms of Service',
    updated: '16 December 2026',
    intro: `These terms apply to your use of moderninnovix.com, the website of ${BUSINESS.legalName}. By using the website you agree to them.`,
    sections: [
      {
        h2: 'About these terms',
        paragraphs: [
          'These terms cover use of the website only. Software, website, marketing and design projects are governed by the written quotation or agreement we sign with each client, which takes priority over these terms for that project.',
        ],
      },
      {
        h2: 'Using the website',
        items: [
          { text: 'You may browse the website and share links to it for personal or business purposes.' },
          { text: 'Do not attempt to disrupt the website, access areas that are not public, or send automated requests at a rate that affects other visitors.' },
          { text: 'Do not submit false, unlawful or harmful content through the enquiry or newsletter forms.' },
          { text: 'Automated agents may read public pages, /llms.txt, the Markdown versions of pages and the read-only tools listed at /.well-known/mcp/server-card.json.' },
        ],
      },
      {
        h2: 'Content and intellectual property',
        paragraphs: [
          `The text, design, logo and graphics on this website belong to ${BUSINESS.legalName} unless stated otherwise. Project screenshots and names belong to their respective owners and are shown as examples of our work. You may quote short passages with a link back to the source page; please ask before reusing larger parts.`,
        ],
      },
      {
        h2: 'Information on the website',
        paragraphs: [
          'We aim to keep service descriptions, project examples and articles accurate and current, but they are general information, not a binding offer. Prices, timelines and deliverables are confirmed only in a written quotation.',
        ],
      },
      {
        h2: 'Links to other websites',
        paragraphs: [
          'The website links to live projects and third-party services. We are not responsible for the content or availability of websites we do not control.',
        ],
      },
      {
        h2: 'Liability',
        paragraphs: [
          'The website is provided as it is. To the extent permitted by law, we are not liable for losses arising from use of, or inability to use, the website. Nothing in these terms limits liability that cannot be limited by law.',
        ],
      },
      {
        h2: 'Privacy',
        paragraphs: [`How we handle information you submit is described in our Privacy Policy at ${SITE_URL}/privacy-policy.`],
      },
      {
        h2: 'Changes and governing law',
        paragraphs: [
          'We may update these terms; the date above shows the latest version. These terms are governed by the laws of Bangladesh.',
        ],
      },
    ],
  },
};

export function legalContactLines() {
  return [
    `${BUSINESS.legalName}, ${BUSINESS.addressDisplay}`,
    `Email: ${BUSINESS.email}`,
    `Phone: ${BUSINESS.phoneDisplay}`,
  ];
}
