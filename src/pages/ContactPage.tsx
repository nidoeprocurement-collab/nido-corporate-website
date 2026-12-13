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

      <section className="bg-nido-soft py-16 sm:py-20">
        <div className="nido-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="nido-eyebrow text-nido-blue">Contact</p>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[-1.2px] text-nido-ink sm:text-4xl">
              Connect with <span className="nido-serif-accent">NIDO Technologies</span>
            </h1>
            <p className="mt-4 text-sm leading-[1.8] text-nido-muted sm:text-base">
              Have questions about the NIDO Procurement Management Platform or onboarding? Reach
              out using the details below.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-nido-line bg-white p-4">
                <Globe className="mt-0.5 h-5 w-5 text-nido-blue" />
                <div>
                  <p className="text-xs font-semibold text-nido-ink">Corporate Website</p>
                  <p className="text-sm text-nido-muted">https://nidotechnologies.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-nido-line bg-white p-4">
                <Mail className="mt-0.5 h-5 w-5 text-nido-blue" />
                <div>
                  <p className="text-xs font-semibold text-nido-ink">
                    Business Inquiries (Editable Placeholder)
                  </p>
                  <p className="text-sm text-nido-muted">contact@nidotechnologies.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-nido-line bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 text-nido-blue" />
                <div>
                  <p className="text-xs font-semibold text-nido-ink">
                    Office Address (Editable Placeholder)
                  </p>
                  <p className="text-sm text-nido-muted">
                    [Insert Registered Office Address Before Publishing]
                  </p>
                </div>
              </div>
            </div>

            <a
              href={CLIENT_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-nido-blue hover:text-nido-ink"
            >
              Existing Client? Go to Login
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[18px] border border-nido-line bg-white p-6 shadow-card sm:p-8">
              {sent ? (
                <div className="py-8 text-center" role="status">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-success-600" />
                  <h2 className="mt-3 font-display text-xl font-bold text-nido-ink">
                    Message Recorded
                  </h2>
                  <p className="mt-2 text-sm text-nido-muted">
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
                    className="mt-5 rounded-[9px] border border-nido-line px-4 py-2 text-sm font-semibold text-nido-ink hover:border-nido-blue hover:text-nido-blue"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-display text-lg font-bold text-nido-ink">Send a Message</h2>
                  <div>
                    <label htmlFor="contactName" className="block text-xs font-semibold text-nido-ink">
                      Your Name *
                    </label>
                    <input
                      id="contactName"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full rounded-[7px] border border-[#d3dced] bg-[#fbfcff] px-3.5 py-2.5 text-sm text-nido-ink outline-none focus:border-nido-blue"
                    />
                  </div>
                  <div>
                    <label htmlFor="contactEmail" className="block text-xs font-semibold text-nido-ink">
                      Email Address *
                    </label>
                    <input
                      id="contactEmail"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-[7px] border border-[#d3dced] bg-[#fbfcff] px-3.5 py-2.5 text-sm text-nido-ink outline-none focus:border-nido-blue"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contactMessage"
                      className="block text-xs font-semibold text-nido-ink"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contactMessage"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-[7px] border border-[#d3dced] bg-[#fbfcff] px-3.5 py-2.5 text-sm text-nido-ink outline-none focus:border-nido-blue"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-[9px] bg-gradient-to-r from-[#5B21B6] via-nido-blue to-[#1D4ED8] px-6 py-3.5 text-sm font-semibold text-white shadow-cta transition hover:-translate-y-0.5 hover:brightness-110"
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

