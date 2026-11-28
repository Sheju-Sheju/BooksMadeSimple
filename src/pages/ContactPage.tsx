import React, { useState } from 'react';
import { Clock, Mail, MessageCircle } from 'lucide-react';
import type { ContactSubmission, SiteContent } from '../types';
import {
  buildWhatsAppSupportUrl,
  validateContactInput,
} from '../utils/storeLogic';

interface ContactPageProps {
  siteContent: SiteContent;
  onSubmitContact: (payload: ContactSubmission) => Promise<string>;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  siteContent,
  onSubmitContact,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setConfirmation(null);

    const payload: ContactSubmission = { name, email, subject, message };
    const validationErr = validateContactInput(payload);
    if (validationErr) {
      setError(validationErr);
      return;
    }

    try {
      setSubmitting(true);
      const reply = await onSubmitContact(payload);
      setConfirmation(reply);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not send your message. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="pb-8 border-b border-slate-800">
        <h1 className="text-3xl sm:text-4xl font-bold text-white">Contact Us</h1>
        <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
          Have a question about an ebook, payment confirmation, or PDF download?
          Reach out via the form below or message our support team directly on
          WhatsApp.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Support Channels */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl bg-[#17243A] border border-slate-700/70 p-6">
            <div className="flex items-center gap-3 text-[#2563EB]">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <h2 className="text-base font-bold text-white">
                WhatsApp Support
              </h2>
            </div>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Fastest option for order inquiries, payment verification, and
              instant PDF delivery assistance.
            </p>
            <p className="mt-2 text-sm font-bold text-white tabular-nums">
              {siteContent.whatsappNumber}
            </p>
            <a
              href={buildWhatsAppSupportUrl(siteContent.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              Contact via WhatsApp
            </a>
          </div>

          <div className="rounded-xl bg-[#17243A] border border-slate-700/70 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Mail
                className="w-5 h-5 text-[#2563EB] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-sm font-bold text-white">Support Email</h2>
                <a
                  href={`mailto:${siteContent.supportEmail}`}
                  className="mt-1 inline-block text-sm text-slate-300 hover:text-white underline underline-offset-4"
                >
                  {siteContent.supportEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-4 border-t border-slate-700/70">
              <Clock
                className="w-5 h-5 text-[#2563EB] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-sm font-bold text-white">
                  Support Availability
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  {siteContent.supportHours}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  No instant support guaranteed.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-xl bg-[#17243A] border border-slate-700/70 p-6 sm:p-8 space-y-5"
        >
          <h2 className="text-xl font-bold text-white">Send a Message</h2>

          {error && (
            <div
              role="alert"
              className="rounded-lg bg-red-950/60 border border-red-500/60 px-4 py-3 text-sm font-medium text-red-200"
            >
              {error}
            </div>
          )}

          {confirmation && (
            <div
              role="status"
              className="rounded-lg bg-[#0B1220] border border-[#2563EB] px-4 py-3 text-sm font-medium text-slate-100"
            >
              {confirmation}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-bold text-slate-300 mb-1.5"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-bold text-slate-300 mb-1.5"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-xs font-bold text-slate-300 mb-1.5"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Order delivery, Download help, Book inquiry"
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#2563EB]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-bold text-slate-300 mb-1.5"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question or order details..."
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#2563EB]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-sm font-bold text-white cursor-pointer"
          >
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};
