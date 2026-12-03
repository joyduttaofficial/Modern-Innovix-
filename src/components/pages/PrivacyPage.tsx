import React from 'react';
import { BUSINESS } from '../../seo/business.js';
import { PageIntro } from '../PageIntro';

// Describes what the website actually collects. Review with a legal adviser
// before relying on it, and update it if new tracking or forms are added.
export const PrivacyPage: React.FC = () => (
  <>
    <PageIntro
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy-policy' }]}
      h1="Privacy Policy"
      intro={`This policy explains how ${BUSINESS.legalName} handles information submitted through moderninnovix.com. Last updated: 3 December 2026.`}
    />
    <section className="py-10 bg-[#FAF6F1]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-base text-[#4A4740] leading-relaxed">
        <div>
          <h2 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-3">Information we collect</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Project enquiry form:</strong> your name, email address, phone number, company, the service you are interested in, budget range and project details.</li>
            <li><strong>Newsletter sign-up:</strong> your email address.</li>
            <li><strong>Direct contact:</strong> anything you send us by email, phone or WhatsApp.</li>
            <li><strong>Browser storage:</strong> the website stores some content in your browser&apos;s local storage so pages load faster on return visits. This stays on your device.</li>
          </ul>
        </div>
        <div>
          <h2 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-3">How we use it</h2>
          <p>We use enquiry and contact details only to reply to you, prepare quotations and deliver the services you ask for. We use newsletter emails only to send updates you subscribed to. We do not sell your personal information.</p>
        </div>
        <div>
          <h2 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-3">Where it is stored</h2>
          <p>Form submissions are stored in Google Firebase (Cloud Firestore). The website is hosted by Hostinger. These providers process data on our behalf under their own security and privacy terms.</p>
        </div>
        <div>
          <h2 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-3">Analytics</h2>
          <p>If we enable Google Analytics, it collects anonymous usage information such as pages visited and device type to help us improve the website. You can block it with your browser&apos;s privacy settings or extensions.</p>
        </div>
        <div>
          <h2 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-3">Your choices</h2>
          <p>You can ask us to show, correct or delete the personal information you have sent us, or to unsubscribe you from the newsletter, by contacting us using the details below.</p>
        </div>
        <div>
          <h2 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-3">Contact</h2>
          <p>
            {BUSINESS.legalName}, {BUSINESS.addressDisplay}<br />
            Email: <a className="text-[#273C8B] underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a><br />
            Phone: <a className="text-[#273C8B] underline" href={`tel:${BUSINESS.phoneE164}`}>{BUSINESS.phoneDisplay}</a>
          </p>
        </div>
      </div>
    </section>
  </>
);
