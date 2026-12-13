import React from 'react';

const FAQ_ITEMS = [
  {
    question: 'What is Nido designed for?',
    answer:
      'Nido is a platform for corporate essentials and integrated services, bringing catalogs, client orders, vendor orders, support, inventory and operational visibility into a connected experience.',
  },
  {
    question: 'Does it cover physical and digital products?',
    answer:
      'The platform scope includes physical products with configurable options as well as digital products, licences and subscriptions, with client and vendor catalog mappings.',
  },
  {
    question: 'Can I try it without creating an account?',
    answer:
      'Yes. Explore the interactive walkthrough on this website using illustrative data. It does not create real orders, connect to your organisation or require credentials.',
  },
  {
    question: 'Where do existing users log in?',
    answer:
      'Use the Login option in the navigation to open the NIDO client application at app.nidotechnologies.in.',
  },
];

export const FaqSection: React.FC = () => {
  return (
    <section className="bg-[#FAF9FF] py-[60px] min-[701px]:py-[75px] min-[1001px]:py-[100px]">
      <div className="nido-container grid grid-cols-1 min-[701px]:grid-cols-[1fr_1.2fr] gap-6 min-[701px]:gap-10 min-[1001px]:gap-20 border-t border-[#E4E0F5] pt-[50px] min-[701px]:pt-[70px]">
        <div>
          <p className="nido-eyebrow text-[#6D28D9] mb-4">A LITTLE MORE CONTEXT</p>
          <h2 className="font-display text-[38px] min-[701px]:text-[40px] min-[1001px]:text-[48px] font-bold leading-[1.15] tracking-[-1.5px] min-[1001px]:tracking-[-2px] text-nido-ink">
            Good questions.
            <br />
            <span className="nido-serif-accent">Clear answers.</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-[#E6E2F6] bg-white px-6 py-5 shadow-sm transition-all duration-200 hover:border-[#D0C7F7] open:border-[#B9ACEF] open:shadow-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[15px] font-semibold text-nido-ink [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F2EEFF] text-[18px] font-normal leading-none text-[#6D28D9]"
                  aria-hidden="true"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="mt-4 text-[14px] leading-[1.8] text-nido-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
