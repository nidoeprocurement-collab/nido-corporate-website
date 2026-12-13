import React, { useRef, useState } from 'react';

interface EnquiryFormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  requirements: string;
}

const INITIAL_STATE: EnquiryFormState = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  interest: '',
  requirements: '',
};

const INTEREST_OPTIONS = [
  'Complete platform overview',
  'Procurement and vendor management',
  'Dashboards and spend analysis',
  'Inventory and asset management',
  'Digital products and subscriptions',
  'Services and support',
] as const;

const RECIPIENT_EMAIL = 'info@nidotechnologies.in';

export const DemoEnquirySection: React.FC = () => {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({});
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const [copyStatus, setCopyStatus] = useState<string>('');
  const previewRef = useRef<HTMLTextAreaElement | null>(null);

  const updateField = <K extends keyof EnquiryFormState>(field: K, value: EnquiryFormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (draft) {
      setDraft(null);
      setCopyStatus('');
    }
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof EnquiryFormState, string>> = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.company.trim()) {
      next.company = 'Please enter your company name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid work email address.';
    }
    if (form.phone.trim() && !/^[+\d\s().-]{7,30}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number or leave this field blank.';
    }
    if (!form.interest.trim()) {
      next.interest = 'Please choose an area of interest.';
    }
    if (!form.requirements.trim()) {
      next.requirements = 'Please tell us briefly about your requirements.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const fullName = form.fullName.trim();
    const company = form.company.trim();
    const email = form.email.trim();
    const phone = form.phone.trim() || 'Not provided';
    const interest = form.interest.trim();
    const requirements = form.requirements.trim();

    const subject = `Nido platform demo enquiry — ${company}`;
    const body = [
      'Hello Nido team,',
      '',
      'I would like to arrange a demo of the Nido platform.',
      '',
      `Name: ${fullName}`,
      `Company: ${company}`,
      `Work email: ${email}`,
      `Phone: ${phone}`,
      `Area of interest: ${interest}`,
      '',
      'Requirements:',
      requirements,
      '',
      'Please contact me using the details above to discuss the demo.',
    ].join('\r\n');

    setDraft({ subject, body });
    setCopyStatus('');
  };

  const handleCopy = async () => {
    if (!draft) return;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(draft.body);
        setCopyStatus(
          `Enquiry text copied. Paste it into your email and send to ${RECIPIENT_EMAIL}.`
        );
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      if (previewRef.current) {
        previewRef.current.focus();
        previewRef.current.select();
        try {
          document.execCommand?.('copy');
        } catch {
          // Ignore legacy execCommand failure in restricted environments
        }
      }
      setCopyStatus(
        'Select and copy the enquiry below, then paste it into your email application.'
      );
    }
  };

  const mailtoHref = draft
    ? `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`
    : `mailto:${RECIPIENT_EMAIL}`;

  return (
    <section className="bg-[#F4F1FC] py-[60px] min-[701px]:py-[75px] min-[1001px]:py-[100px]">
      <div className="nido-container">
        <div
          id="contact-demo"
          className="scroll-mt-[110px] grid grid-cols-1 min-[701px]:grid-cols-[1fr_1.15fr] gap-[25px] min-[701px]:gap-[30px] min-[1001px]:gap-[65px] rounded-[20px] border border-[#DDD7FA] border-t-4 border-t-[#5B21B6] bg-white px-5 py-6 min-[701px]:p-[30px] min-[1001px]:p-[45px] shadow-elevated"
        >
          <div>
            <p className="nido-eyebrow text-[#6D28D9] mb-4">LET’S TALK ABOUT YOUR WORKSPACE</p>
            <h2 className="font-display text-[31px] min-[701px]:text-[32px] min-[1001px]:text-[38px] font-bold leading-[1.15] tracking-[-1.5px] text-nido-ink">
              A demo built around
              <br />
              <span className="nido-serif-accent">your business.</span>
            </h2>
            <p className="mt-6 text-[15px] leading-[1.9] text-nido-muted">
              Tell us about your organisation and the purchasing challenges you want to solve. Share
              your details to prepare a demo enquiry for the Nido team.
            </p>
            <a
              href={`mailto:${RECIPIENT_EMAIL}`}
              className="my-2.5 inline-block break-all border-b border-[#b3c0f7] pb-[5px] text-[16px] font-bold text-nido-blue transition-colors hover:text-nido-ink"
            >
              {RECIPIENT_EMAIL}
            </a>
            <p className="mt-4 text-[12px] leading-[1.9] text-nido-muted">
              Prefer to write directly? Email us with your name, company and requirements.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 min-[701px]:grid-cols-2 gap-[18px]">
              <label className="block text-[13px] font-semibold leading-[1.7] text-nido-ink">
                Full name <span className="text-nido-blue">*</span>
                <input
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  required
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  className="mt-[7px] block w-full rounded-[7px] border border-[#d3dced] bg-[#fbfcff] p-3 text-[14px] font-normal text-nido-ink outline-none focus:border-nido-blue"
                />
                {errors.fullName && (
                  <span className="mt-1 block text-[12px] font-medium text-[#b13c45]">
                    {errors.fullName}
                  </span>
                )}
              </label>

              <label className="block text-[13px] font-semibold leading-[1.7] text-nido-ink">
                Company name <span className="text-nido-blue">*</span>
                <input
                  name="company"
                  type="text"
                  autoComplete="organization"
                  maxLength={150}
                  required
                  value={form.company}
                  onChange={(e) => updateField('company', e.target.value)}
                  placeholder="Your organisation"
                  aria-invalid={Boolean(errors.company)}
                  className="mt-[7px] block w-full rounded-[7px] border border-[#d3dced] bg-[#fbfcff] p-3 text-[14px] font-normal text-nido-ink outline-none focus:border-nido-blue"
                />
                {errors.company && (
                  <span className="mt-1 block text-[12px] font-medium text-[#b13c45]">
                    {errors.company}
                  </span>
                )}
              </label>

              <label className="block text-[13px] font-semibold leading-[1.7] text-nido-ink">
                Work email <span className="text-nido-blue">*</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={200}
                  required
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-[7px] block w-full rounded-[7px] border border-[#d3dced] bg-[#fbfcff] p-3 text-[14px] font-normal text-nido-ink outline-none focus:border-nido-blue"
                />
                {errors.email && (
                  <span className="mt-1 block text-[12px] font-medium text-[#b13c45]">
                    {errors.email}
                  </span>
                )}
              </label>

              <label className="block text-[13px] font-semibold leading-[1.7] text-nido-ink">
                Phone number <small className="text-[11px] font-normal text-nido-muted">(optional)</small>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="Include country code"
                  aria-invalid={Boolean(errors.phone)}
                  className="mt-[7px] block w-full rounded-[7px] border border-[#d3dced] bg-[#fbfcff] p-3 text-[14px] font-normal text-nido-ink outline-none focus:border-nido-blue"
                />
                {errors.phone && (
                  <span className="mt-1 block text-[12px] font-medium text-[#b13c45]">
                    {errors.phone}
                  </span>
                )}
              </label>

              <label className="min-[701px]:col-span-2 block text-[13px] font-semibold leading-[1.7] text-nido-ink">
                What would you like to explore? <span className="text-nido-blue">*</span>
                <select
                  name="interest"
                  required
                  value={form.interest}
                  onChange={(e) => updateField('interest', e.target.value)}
                  aria-invalid={Boolean(errors.interest)}
                  className="mt-[7px] block w-full rounded-[7px] border border-[#d3dced] bg-[#fbfcff] p-3 text-[14px] font-normal text-nido-ink outline-none focus:border-nido-blue"
                >
                  <option value="">Choose an area of interest</option>
                  {INTEREST_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.interest && (
                  <span className="mt-1 block text-[12px] font-medium text-[#b13c45]">
                    {errors.interest}
                  </span>
                )}
              </label>

              <label className="min-[701px]:col-span-2 block text-[13px] font-semibold leading-[1.7] text-nido-ink">
                Your requirements <span className="text-nido-blue">*</span>
                <textarea
                  name="requirements"
                  rows={4}
                  required
                  maxLength={1800}
                  value={form.requirements}
                  onChange={(e) => updateField('requirements', e.target.value)}
                  placeholder="Tell us about your current process, team and goals."
                  aria-invalid={Boolean(errors.requirements)}
                  className="mt-[7px] block w-full resize-y rounded-[7px] border border-[#d3dced] bg-[#fbfcff] p-3 text-[14px] font-normal text-nido-ink outline-none focus:border-nido-blue"
                />
                {errors.requirements && (
                  <span className="mt-1 block text-[12px] font-medium text-[#b13c45]">
                    {errors.requirements}
                  </span>
                )}
              </label>
            </div>

            <p className="my-[18px] text-[12px] leading-[1.9] text-nido-muted">
              This form prepares an email draft. Your details are not stored by this page or
              submitted automatically. Review and send the draft in your email application.
            </p>

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-[9px] bg-gradient-to-r from-[#5B21B6] via-nido-blue to-[#1D4ED8] px-6 py-4 text-[13px] font-semibold text-white shadow-cta transition duration-200 hover:-translate-y-[3px] hover:brightness-110"
            >
              Prepare demo enquiry
            </button>

            {draft && (
              <div
                id="enquiry-result"
                aria-live="polite"
                className="mt-[22px] border-t border-nido-line pt-[18px]"
              >
                <p className="text-[13px] leading-[1.8] text-nido-ink">
                  Your enquiry is ready. Open the draft below, then send it from your email
                  application.
                </p>

                <div className="my-3 flex flex-wrap items-center gap-3">
                  <a
                    id="enquiry-email"
                    href={mailtoHref}
                    className="inline-flex items-center justify-center rounded-[9px] border border-nido-blue bg-nido-blue px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-brand-600"
                  >
                    Open email draft
                  </a>

                  <button
                    type="button"
                    id="copy-enquiry"
                    onClick={handleCopy}
                    className="rounded-[7px] border border-nido-line bg-white px-4 py-3 text-[13px] font-semibold text-nido-blue transition hover:border-nido-blue"
                  >
                    Copy enquiry text
                  </button>
                </div>

                {copyStatus && (
                  <p role="status" className="my-2 text-[12px] leading-[1.8] text-nido-muted">
                    {copyStatus}
                  </p>
                )}

                <textarea
                  ref={previewRef}
                  id="enquiry-text"
                  readOnly
                  aria-label="Prepared enquiry text"
                  rows={9}
                  value={draft.body}
                  className="mt-2 block w-full resize-y rounded-[7px] border border-[#d3dced] bg-[#fbfcff] p-3 text-[12px] text-nido-ink outline-none focus:border-nido-blue"
                />

                <p className="mt-3 text-[12px] leading-[1.9] text-nido-muted">
                  If an email app does not open, copy the text and email it to{' '}
                  <a
                    href={`mailto:${RECIPIENT_EMAIL}`}
                    className="font-semibold text-nido-blue underline"
                  >
                    {RECIPIENT_EMAIL}
                  </a>
                  .
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
