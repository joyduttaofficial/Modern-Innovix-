import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, MessageSquare, Clock } from 'lucide-react';
import { BUSINESS } from '../seo/business.js';
import { motion } from 'framer-motion';
import { FadeIn, StaggerContainer, StaggerItem, HoverCard } from './AnimatedSection';

export const ContactSection: React.FC = () => {
  const { companyInfo, addInquiry } = useData();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: 'Custom Software Development',
    budget: '$500 – $1,000',
    details: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const servicesList = [
    'Custom Software Development',
    'Website Development',
    'WordPress Development',
    'AI Solutions',
    'Digital Marketing',
    'SEO Optimization',
    'Graphic Design'
  ];

  const budgetRanges = [
    '$500 – $1,000',
    '$1,000 – $3,000',
    '$3,000 – $5,000',
    '$5,000 – $10,000',
    '$10,000+'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Field validation
    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMessage('Please enter your WhatsApp or phone number.');
      return;
    }
    if (!formData.details.trim()) {
      setErrorMessage('Please provide some project details.');
      return;
    }

    setIsSubmitting(true);

    // Primary Notification Recipients requested by user
    const recipientEmails = 'moderninnovix@gmail.com,joydutta398878@gmail.com';
    const emailSubject = encodeURIComponent(`New Project Inquiry from ${formData.fullName} (${formData.service})`);
    const emailBody = encodeURIComponent(
      `NEW PROJECT INQUIRY DETAILS:\n\n` +
      `Full Name: ${formData.fullName}\n` +
      `Email Address: ${formData.email}\n` +
      `Phone/WhatsApp: ${formData.phone}\n` +
      `Company: ${formData.company || 'N/A'}\n` +
      `Service Required: ${formData.service}\n` +
      `Estimated Budget: ${formData.budget}\n\n` +
      `Project Details:\n${formData.details}\n\n` +
      `---\nSubmitted via Modern Innovix Website`
    );

    const openMailto = () => {
      try {
        window.open(`mailto:${recipientEmails}?subject=${emailSubject}&body=${emailBody}`, '_blank');
      } catch {
        // Mail client not available.
      }
    };

    // Save to Firestore (Admin Inbox). Only show success once the server confirms.
    void (async () => {
      try {
        await addInquiry({
          ...formData,
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          company: formData.company.trim(),
          details: formData.details.trim()
        });
        setIsSubmitted(true);
        openMailto();
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          company: '',
          service: 'Custom Software Development',
          budget: '$500 – $1,000',
          details: ''
        });
      } catch {
        setErrorMessage(
          `Sorry, we couldn't submit your inquiry right now. Please email us at ${companyInfo.email} or message us on WhatsApp at ${companyInfo.whatsapp}.`
        );
        openMailto();
      } finally {
        setIsSubmitting(false);
      }
    })();
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#FAF6F1] border-t border-[#E3DED6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="mb-16">
            <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-3">
              07 — LET'S TALK
            </div>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#201F1B] tracking-tight mb-4">
              Have an idea? <span className="font-serif-display italic text-[#273C8B]">Let's build it.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#77736B] max-w-2xl">
              Tell us about your project. Let's explore how Modern Innovix can turn your idea into a practical digital solution.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Agency Contact Info */}
          <FadeIn direction="right" className="lg:col-span-5">
            <div className="bg-[#FDFDFB] border border-[#E3DED6] rounded-2xl p-8 space-y-8 shadow-xs">
              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-2">
                  Direct Contact Information
                </h3>
                <p className="text-sm text-[#77736B] leading-relaxed">
                  Reach out to us directly for urgent inquiries, consultation requests, or strategic technology partnerships.
                </p>
              </div>

              <StaggerContainer staggerDelay={0.1} className="space-y-4">
                {/* Email */}
                <StaggerItem>
                  <motion.a
                    href={`mailto:${BUSINESS.email}`}
                    whileHover={{ x: 4, borderColor: '#273C8B' }}
                    className="flex items-center gap-4 p-3.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6]/80 transition-colors group cursor-pointer block"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#273C8B]/10 text-[#273C8B] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase text-[#77736B]">Email Us</div>
                      <div className="text-sm font-semibold text-[#201F1B] group-hover:text-[#273C8B] transition-colors">
                        {BUSINESS.email}
                      </div>
                    </div>
                  </motion.a>
                </StaggerItem>

                {/* WhatsApp & Phone */}
                <StaggerItem>
                  <motion.a
                    href={`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4, borderColor: '#273C8B' }}
                    className="flex items-center gap-4 p-3.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6]/80 transition-colors group cursor-pointer block"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#273C8B]/10 text-[#273C8B] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase text-[#77736B]">WhatsApp / Phone</div>
                      <div className="text-sm font-semibold text-[#201F1B] group-hover:text-[#273C8B] transition-colors">
                        {companyInfo.phone}
                      </div>
                    </div>
                  </motion.a>
                </StaggerItem>

                {/* Location */}
                <StaggerItem>
                  <motion.a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4, borderColor: '#273C8B' }}
                    className="flex items-center gap-4 p-3.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6]/80 transition-colors group cursor-pointer block"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#273C8B]/10 text-[#273C8B] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase text-[#77736B]">Office · Get directions</div>
                      <address className="not-italic text-sm font-semibold text-[#201F1B] group-hover:text-[#273C8B] transition-colors">
                        {BUSINESS.legalName}, {BUSINESS.addressDisplay}
                      </address>
                    </div>
                  </motion.a>
                </StaggerItem>

                {/* Business hours */}
                <StaggerItem>
                  <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6]/80">
                    <div className="w-10 h-10 rounded-lg bg-[#273C8B]/10 text-[#273C8B] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase text-[#77736B]">Business Hours</div>
                      <div className="text-sm font-semibold text-[#201F1B]">{BUSINESS.hoursDisplay}</div>
                    </div>
                  </div>
                </StaggerItem>
              </StaggerContainer>

              {/* Social Channels */}
              <div className="pt-4 border-t border-[#E3DED6]/60">
                <div className="text-xs font-mono uppercase text-[#77736B] mb-3">Connect With Us</div>
                <div className="flex items-center gap-3">
                  {companyInfo.facebook && (
                    <motion.a
                      href={companyInfo.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-3 py-1.5 rounded-lg bg-[#FAF6F1] border border-[#E3DED6] text-xs font-semibold text-[#201F1B] hover:bg-[#273C8B] hover:text-white hover:border-[#273C8B] transition-all"
                    >
                      Facebook
                    </motion.a>
                  )}
                  {companyInfo.linkedin && (
                    <motion.a
                      href={companyInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-3 py-1.5 rounded-lg bg-[#FAF6F1] border border-[#E3DED6] text-xs font-semibold text-[#201F1B] hover:bg-[#273C8B] hover:text-white hover:border-[#273C8B] transition-all"
                    >
                      LinkedIn
                    </motion.a>
                  )}
                  {companyInfo.instagram && (
                    <motion.a
                      href={companyInfo.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-3 py-1.5 rounded-lg bg-[#FAF6F1] border border-[#E3DED6] text-xs font-semibold text-[#201F1B] hover:bg-[#273C8B] hover:text-white hover:border-[#273C8B] transition-all"
                    >
                      Instagram
                    </motion.a>
                  )}
                </div>
              </div>

            </div>
          </FadeIn>

          {/* Right Column: Project Inquiry Form */}
          <FadeIn direction="left" className="lg:col-span-7">
            <div className="bg-[#FDFDFB] border border-[#E3DED6] rounded-2xl p-8 shadow-xs">
              
              <h3 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-2 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#273C8B]" />
                <span>Start a Project Inquiry</span>
              </h3>
              <p className="text-sm text-[#77736B] mb-6">
                Fill out the project brief below and our engineering lead will respond within 24 hours.
              </p>

              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 rounded-2xl bg-[#273C8B]/10 border border-[#273C8B]/30 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-[#273C8B] text-white flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif-display text-2xl font-bold text-[#201F1B]">
                    Inquiry Dispatched & Saved!
                  </h4>
                  <p className="text-sm text-[#77736B] max-w-md mx-auto">
                    Thank you for reaching out to Modern Innovix. Your inquiry has been saved to the Admin Inbox and sent to:
                  </p>
                  <div className="p-3 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-xs font-mono font-semibold text-[#273C8B] max-w-md mx-auto">
                    moderninnovix@gmail.com · joydutta398878@gmail.com
                  </div>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setIsSubmitted(false)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#273C8B] text-white text-xs font-semibold hover:bg-[#1E2F70] transition-all shadow-xs cursor-pointer"
                    >
                      <span>Submit Another Inquiry</span>
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  // Declarative WebMCP: lets in-browser agents fill this form for the user.
                  {...({
                    toolname: 'send_project_inquiry',
                    tooldescription:
                      'Send a project enquiry to Modern Innovix with the visitor\'s name, email, phone, company, service of interest, budget range and project details. Only submit with the visitor\'s approval.',
                  } as Record<string, string>)}
                >
                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="contact-fullName" className="block text-xs font-semibold text-[#201F1B] mb-1.5">
                        Full Name <span className="text-[#273C8B]">*</span>
                      </label>
                      <input
                        id="contact-fullName" name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Tanvir Ahmed"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-sm text-[#201F1B] focus:outline-hidden focus:border-[#273C8B] transition-colors"
                        required
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#201F1B] mb-1.5">
                        Email Address <span className="text-[#273C8B]">*</span>
                      </label>
                      <input
                        id="contact-email" name="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. tanvir@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-sm text-[#201F1B] focus:outline-hidden focus:border-[#273C8B] transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone / WhatsApp */}
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#201F1B] mb-1.5">
                        WhatsApp / Phone <span className="text-[#273C8B]">*</span>
                      </label>
                      <input
                        id="contact-phone" name="phone"
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +880 1700-000000"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-sm text-[#201F1B] focus:outline-hidden focus:border-[#273C8B] transition-colors"
                        required
                      />
                    </div>

                    {/* Company Name */}
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-semibold text-[#201F1B] mb-1.5">
                        Company Name (Optional)
                      </label>
                      <input
                        id="contact-company" name="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Innovix Corp"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-sm text-[#201F1B] focus:outline-hidden focus:border-[#273C8B] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Service Dropdown */}
                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-semibold text-[#201F1B] mb-1.5">
                        Service Required
                      </label>
                      <select
                        id="contact-service" name="service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-sm text-[#201F1B] focus:outline-hidden focus:border-[#273C8B] transition-colors"
                      >
                        {servicesList.map((svc, idx) => (
                          <option key={idx} value={svc}>
                            {svc}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Budget Dropdown */}
                    <div>
                      <label htmlFor="contact-budget" className="block text-xs font-semibold text-[#201F1B] mb-1.5">
                        Estimated Budget
                      </label>
                      <select
                        id="contact-budget" name="budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-sm text-[#201F1B] focus:outline-hidden focus:border-[#273C8B] transition-colors"
                      >
                        {budgetRanges.map((range, idx) => (
                          <option key={idx} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label htmlFor="contact-details" className="block text-xs font-semibold text-[#201F1B] mb-1.5">
                      Project Details & Requirements <span className="text-[#273C8B]">*</span>
                    </label>
                    <textarea
                        id="contact-details" name="details"
                      rows={4}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      placeholder="Describe your goals, key features, target timeline, or overall vision..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-sm text-[#201F1B] focus:outline-hidden focus:border-[#273C8B] transition-colors resize-none"
                      required
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02, boxShadow: '0 10px 20px -5px rgba(39, 60, 139, 0.3)' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 px-6 rounded-full bg-[#273C8B] text-white font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Submitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>
                </form>
              )}

            </div>
          </FadeIn>

        </div>

      </div>
    </section>
  );
};
