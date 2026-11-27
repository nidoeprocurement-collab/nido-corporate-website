import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Globe, Mail, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CLIENT_LOGIN_URL } from '../components/Navbar';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Get in touch with NIDO Technologies for platform inquiries, partnerships, or demonstration requests."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-500">Contact</p>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Connect with NIDO Technologies
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Have questions about the NIDO Procurement Management Platform or onboarding? Reach
              out using the details below.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-surface-border bg-white p-4">
                <Globe className="mt-0.5 h-5 w-5 text-brand-500" />
                <div>
                  <p className="text-xs font-semibold text-navy-900">Corporate Website</p>
                  <p className="text-sm text-ink-secondary">https://nidotechnologies.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-surface-border bg-white p-4">
                <Mail className="mt-0.5 h-5 w-5 text-brand-500" />
                <div>
                  <p className="text-xs font-semibold text-navy-900">
                    Business Inquiries (Editable Placeholder)
                  </p>
                  <p className="text-sm text-ink-secondary">contact@nidotechnologies.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-surface-border bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 text-brand-500" />
                <div>
                  <p className="text-xs font-semibold text-navy-900">
                    Office Address (Editable Placeholder)
                  </p>
                  <p className="text-sm text-ink-secondary">
                    [Insert Registered Office Address Before Publishing]
                  </p>
                </div>
              </div>
            </div>

            <a
              href={CLIENT_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 hover:text-brand-600"
            >
              Existing Client? Go to Client Login
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
              {sent ? (
                <div className="py-8 text-center" role="status">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-success-600" />
                  <h2 className="mt-3 font-display text-xl font-bold text-navy-900">
                    Message Recorded
                  </h2>
                  <p className="mt-2 text-sm text-ink-secondary">
                    Thank you, {name}. Your message has been captured in this frontend preview.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setName('');
                      setEmail('');
                      setMessage('');
                      setSent(false);
                    }}
                    className="mt-5 rounded-xl border border-surface-border px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-surface-bg"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-display text-lg font-bold text-navy-900">Send a Message</h2>
                  <div>
                    <label htmlFor="contactName" className="block text-xs font-semibold text-navy-900">
                      Your Name *
                    </label>
                    <input
                      id="contactName"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="contactEmail" className="block text-xs font-semibold text-navy-900">
                      Email Address *
                    </label>
                    <input
                      id="contactEmail"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contactMessage"
                      className="block text-xs font-semibold text-navy-900"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contactMessage"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

