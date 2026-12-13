import React from 'react';

const TOPICS = [
  'Corporate essentials',
  'Digital products',
  'Integrated services',
  'Everyday operations',
];

export const TopicStrip: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-[#090F24] via-nido-ink to-[#151B42] text-white border-y border-white/10">
      <div className="nido-container flex items-center justify-start min-[701px]:justify-between gap-[22px] min-[1001px]:gap-7 overflow-x-auto py-5 min-[701px]:py-[27px] text-[12px] min-[701px]:text-[14px]">
        <span className="hidden min-[1001px]:inline shrink-0 text-[10px] font-semibold tracking-[1.5px] text-[#a8b5d1]">
          A SINGLE WORKSPACE FOR
        </span>

        {TOPICS.map((topic, index) => (
          <React.Fragment key={topic}>
            <b className="whitespace-nowrap font-medium">{topic}</b>
            {index < TOPICS.length - 1 && (
              <i className="not-italic text-[18px] min-[701px]:text-[22px] leading-none text-nido-lime" aria-hidden="true">
                ✳
              </i>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
