import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { Mail, ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUBSCRIBED_STORAGE_KEY = 'modern_innovix_newsletter_emails';

function getStoredSubscribedEmails(): string[] {
  try {
    const raw = localStorage.getItem(SUBSCRIBED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function storeSubscribedEmail(email: string): void {
  try {
    const existing = getStoredSubscribedEmails();
    if (!existing.includes(email)) {
      localStorage.setItem(SUBSCRIBED_STORAGE_KEY, JSON.stringify([...existing, email]));
    }
  } catch {
    // Ignore storage quota errors
  }
}

export const NewsletterSignup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const persistSubscriber = async (normalizedEmail: string) => {
    try {
      await addDoc(collection(db, 'newsletter_subscribers'), {
        email: normalizedEmail,
        subscribedAt: serverTimestamp(),
        source: 'footer',
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'newsletter_subscribers');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();

    if (!trimmed) {
      setStatus('error');
      setFeedbackMessage('Please enter your email address.');
      return;
    }

    if (trimmed.length < 5 || trimmed.length > 254 || !EMAIL_REGEX.test(trimmed)) {
      setStatus('error');
      setFeedbackMessage('Please enter a valid email address (e.g. name@company.com).');
      return;
    }

    const storedEmails = getStoredSubscribedEmails();
    if (storedEmails.includes(trimmed)) {
      setStatus('success');
      setFeedbackMessage('This email is already subscribed to Modern Innovix updates.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      await persistSubscriber(trimmed);
      storeSubscribedEmail(trimmed);
      setStatus('success');
      setFeedbackMessage('Subscribed successfully. Thank you for joining our newsletter.');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedbackMessage('Unable to subscribe right now. Please check your connection and try again.');
    }
  };

  return (
    <div className="bg-[#FDFDFB] border border-[#E3DED6] rounded-2xl p-6 sm:p-8 mb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        <div className="lg:col-span-6 space-y-2">
          <div className="text-xs font-mono font-semibold uppercase tracking-widest text-[#1B6046]">
            Newsletter
          </div>
          <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#201F1B] tracking-tight">
            Stay ahead on software &amp; <span className="italic text-[#1B6046] font-normal">AI insights.</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#77736B] leading-relaxed max-w-lg">
            Receive practical updates on custom software engineering, ERP automation, and new releases from Modern Innovix.
          </p>
        </div>

        <div className="lg:col-span-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <Mail className="w-4 h-4 text-[#77736B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') {
                      setStatus('idle');
                      setFeedbackMessage('');
                    }
                  }}
                  placeholder="Enter your work email"
                  maxLength={254}
                  disabled={status === 'submitting'}
                  aria-invalid={status === 'error'}
                  aria-describedby={feedbackMessage ? 'footer-newsletter-feedback' : undefined}
                  className="w-full h-11 pl-11 pr-4 rounded-full bg-[#FAF6F1] border border-[#E3DED6] text-sm text-[#201F1B] placeholder:text-[#77736B]/70 focus:outline-hidden focus:border-[#1B6046] transition-colors disabled:opacity-60"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'submitting'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="h-11 px-6 rounded-full bg-[#1B6046] text-white text-sm font-medium hover:bg-[#164e38] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 disabled:opacity-60 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Subscribing...</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {feedbackMessage && (
                <motion.div
                  id="footer-newsletter-feedback"
                  key={`${status}-${feedbackMessage}`}
                  role={status === 'error' ? 'alert' : 'status'}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className={`flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-xl border ${
                    status === 'success'
                      ? 'bg-[#1B6046]/10 border-[#1B6046]/25 text-[#1B6046]'
                      : 'bg-red-50 border-red-200 text-red-700'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{feedbackMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </div>
  );
};
