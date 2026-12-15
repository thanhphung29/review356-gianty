'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { askAi, ChatIcon } from './ask-ai';

/** Hero question box: type a question (or pick a suggestion) → it is copied and the Koriva chat opens. */
export default function AiAssistantCard({ ns, location }: { ns: string; location: string }) {
  const t = useTranslations('tools.guide.ai');
  const tp = useTranslations(`${ns}.ai`);
  const [q, setQ] = useState('');
  const chips = tp.raw('chips') as string[];

  return (
    <div className="tw:box-border tw:flex tw:w-full tw:flex-col tw:gap-3.5 tw:rounded-[18px] tw:border tw:border-[#d0d5dd] tw:bg-white tw:p-4 tw:text-left tw:shadow-[0_12px_32px_rgba(16,24,40,.08)] tw:sm:p-5">
      <div className="tw:flex tw:items-center tw:gap-2.5 tw:text-[15px] tw:font-semibold tw:text-[#101828]">
        <span className="tw:flex tw:size-8 tw:items-center tw:justify-center tw:rounded-[10px] tw:bg-[#e5f0ec] tw:text-[#0d4640]">
          <ChatIcon size={18} />
        </span>
        {t('title')}
      </div>

      <form
        className="tw:flex tw:flex-col tw:gap-2.5 tw:sm:flex-row tw:sm:items-stretch"
        onSubmit={(e) => {
          e.preventDefault();
          askAi(q, location);
        }}
      >
        <label htmlFor="guide-ask" className="tw:sr-only">
          {t('label')}
        </label>
        <input
          id="guide-ask"
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={tp('placeholder')}
          className="tw:box-border tw:min-h-12 tw:min-w-0 tw:flex-1 tw:rounded-xl tw:border tw:border-[#d0d5dd] tw:bg-white tw:px-4 tw:py-3 tw:text-[#101828] tw:outline-none tw:placeholder:text-[#98a2b3] tw:focus:border-[#0d4640] tw:focus:ring-3 tw:focus:ring-[#0d46401f]"
          style={{ font: '400 16px/1.4 var(--font-be-vietnam-pro), sans-serif' }}
        />
        {/* Same coral + teal-wave button as the header CTA. */}
        <button
          type="submit"
          className="button cta-wave tw:shrink-0 tw:cursor-pointer tw:whitespace-nowrap tw:border-0"
          style={{ marginLeft: 0, minHeight: 48, fontSize: 15 }}
        >
          {t('submit')}
        </button>
      </form>

      <div className="tw:flex tw:flex-wrap tw:gap-2">
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setQ(c);
              askAi(c, `${location}_chip`);
            }}
            className="tw:min-h-10 tw:cursor-pointer tw:rounded-full tw:border tw:border-[#eaecf0] tw:bg-[#f2f4f7] tw:px-3.5 tw:py-2 tw:text-left tw:text-[#344054] tw:transition-colors tw:hover:border-[#b5d3c9] tw:hover:bg-[#e5f0ec] tw:hover:text-[#0d4640]"
            style={{ font: '400 14px/1.4 var(--font-be-vietnam-pro), sans-serif' }}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="tw:m-0 tw:text-[12px] tw:leading-normal tw:text-[#475467]">{t('disclaimer')}</p>
    </div>
  );
}
