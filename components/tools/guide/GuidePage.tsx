import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faArrowDown,
  faArrowRight,
  faArrowsRotate,
  faBan,
  faBell,
  faChartLine,
  faCheck,
  faCircleCheck,
  faCircleExclamation,
  faClipboardList,
  faCode,
  faCopy,
  faExpand,
  faFilter,
  faFlag,
  faFolderOpen,
  faGift,
  faHourglassHalf,
  faKey,
  faLink,
  faLocationDot,
  faMagnifyingGlass,
  faMapLocationDot,
  faPaperPlane,
  faPaperclip,
  faPenToSquare,
  faPhone,
  faQrcode,
  faReply,
  faSignature,
  faStar,
  faStore,
  faTags,
  faTriangleExclamation,
  faUpRightFromSquare,
  faUserCheck,
  faUserShield,
  faUserSlash,
  faWrench,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { Link } from '@/i18n/navigation';
import { getTool, localizedHelpUrl, type ToolSlug } from '@/lib/tools';
import ToolsCtaButton from './ToolsCtaButton';
import AiAssistantCard from './AiAssistantCard';
import GuideSteps from './GuideSteps';
import SchemaGuideSteps from './SchemaGuideSteps';
import MapGuideSteps from './MapGuideSteps';
import TrackingGuideSteps from './TrackingGuideSteps';
import ReviewCalculator from '@/components/tools/ReviewCalculator';
import type { PreviewId } from './previews';
import { AskAiButton, AskAiToast, ChatIcon } from './ask-ai';

type Guide = {
  /** page texts: tools.<ns> (shared labels live in tools.guide) */
  ns: string;
  /** sample screen next to the steps, or 'schema' / 'map' / 'tracking' = the tool's fields in the steps + live result,
   *  or 'calculator' = the review calculator instead of steps */
  preview: PreviewId | 'schema' | 'map' | 'tracking' | 'calculator';
  /** official docs in the appendix: keys of the tool's `links` in lib/tools.ts, in display order */
  docs: string[];
  /** "What to do next" cards */
  next: ToolSlug[];
  /** index of the mistake illustrated with map pins instead of wrong/right text */
  pinsMistake?: number;
  /** 'rows': steps in one row on top, then the active step next to the sample screen (default: accordion) */
  stepsLayout?: 'rows';
  /** 'rows' layout: one icon per step (map pins in the step row), same order as the steps */
  stepIcons?: IconDefinition[];
};

/** Content and layout options of each tool page. */
const GUIDES: Record<ToolSlug, Guide> = {
  'create-business-profile': {
    ns: 'gbp',
    preview: 'gbp',
    docs: ['add', 'verify', 'guidelines'],
    next: ['get-owner-access', 'tracking-link', 'review-calculator'],
    pinsMistake: 1,
    stepsLayout: 'rows',
    // prepare info, start, category, address, contact, verify, complete
    stepIcons: [faClipboardList, faStore, faTags, faLocationDot, faPhone, faUserCheck, faStar],
  },
  'local-business-schema': {
    ns: 'schemaGuide',
    preview: 'schema',
    docs: ['docs'],
    next: ['map-embed', 'tracking-link', 'google-policies'],
    stepsLayout: 'rows',
    // fill in, copy the code, paste into the website, test
    stepIcons: [faPenToSquare, faCopy, faCode, faCircleCheck],
  },
  'map-embed': {
    ns: 'mapGuide',
    preview: 'map',
    docs: ['embedApi'],
    next: ['local-business-schema', 'tracking-link', 'review-calculator'],
    stepsLayout: 'rows',
    // name + address, size + zoom, copy + paste
    stepIcons: [faLocationDot, faExpand, faCode],
  },
  'tracking-link': {
    ns: 'trackingGuide',
    preview: 'tracking',
    docs: ['utm', 'placeId'],
    next: ['review-calculator', 'local-business-schema', 'map-embed'],
    stepsLayout: 'rows',
    // UTM website link, add it to the profile, read the numbers, review invite link
    stepIcons: [faLink, faPaperclip, faChartLine, faQrcode],
  },
  'review-calculator': {
    ns: 'calcGuide',
    preview: 'calculator',
    docs: ['score', 'ranking', 'ugc'],
    next: ['tracking-link', 'google-policies', 'local-business-schema'],
  },
  'change-address': {
    ns: 'address',
    preview: 'address',
    docs: ['edit', 'verify'],
    next: ['map-embed', 'local-business-schema', 'appeal'],
    stepsLayout: 'rows',
    // don't create a new profile, open edit, new address + pin, wait for review, update everywhere
    stepIcons: [faCircleExclamation, faPenToSquare, faMapLocationDot, faHourglassHalf, faArrowsRotate],
  },
  appeal: {
    ns: 'appealGuide',
    preview: 'appeal',
    docs: ['suspended', 'reviews', 'guidelines'],
    next: ['google-policies', 'get-owner-access', 'change-address'],
    stepsLayout: 'rows',
    // find the problem, fix it first, gather evidence, send the appeal, reported reviews
    stepIcons: [faMagnifyingGlass, faWrench, faFolderOpen, faPaperPlane, faFlag],
  },
  'google-policies': {
    ns: 'policyGuide',
    preview: 'policy',
    docs: ['guidelines', 'ugc', 'edit'],
    next: ['review-calculator', 'tracking-link', 'appeal'],
    stepsLayout: 'rows',
    // real name, accurate address + category, no fake reviews, no incentives, no review gating, reply well, stay updated
    stepIcons: [faSignature, faLocationDot, faBan, faGift, faFilter, faReply, faBell],
  },
  'get-owner-access': {
    ns: 'owner',
    preview: 'owner',
    docs: ['request', 'add'],
    next: ['tracking-link', 'google-policies', 'review-calculator'],
    stepsLayout: 'rows',
    // unclaimed profile, known holder, holder unreachable, no reply, transfer primary ownership
    stepIcons: [faMagnifyingGlass, faUserShield, faUserSlash, faHourglassHalf, faKey],
  },
};

type Mistake = { title: string; bad: string; ok: string; text: string };
const JOURNEY: { key: 'start' | 'optimize' | 'reviews' | 'troubleshoot'; color: string; numText: string; slugs: ToolSlug[] }[] = [
  { key: 'start', color: '#0d4640', numText: '#fff', slugs: ['create-business-profile', 'get-owner-access'] },
  { key: 'optimize', color: '#145b53', numText: '#fff', slugs: ['local-business-schema', 'map-embed', 'tracking-link'] },
  { key: 'reviews', color: '#e3a73c', numText: '#101828', slugs: ['review-calculator'] },
  { key: 'troubleshoot', color: '#e55942', numText: '#fff', slugs: ['change-address', 'appeal', 'google-policies'] },
];

/** Full-width coloured band inside the 1180px tools <main> (body has overflow-x:hidden). */
const BLEED = 'tw:mx-[calc(50%-50vw)] tw:px-5';
const H2 = 'tw:m-0 tw:font-bold tw:leading-tight tw:tracking-[-0.02em]';

function Example({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <div className={`tw:flex tw:items-start tw:gap-2.5 tw:rounded-[10px] tw:px-3 tw:py-2.5 ${ok ? 'tw:bg-[#ecfdf3]' : 'tw:bg-[#fef3f2]'}`}>
      <FontAwesomeIcon icon={ok ? faCheck : faXmark} className={`tw:mt-[3px] ${ok ? 'tw:text-[#067647]' : 'tw:text-[#b42318]'}`} aria-hidden="true" />
      <span className={ok ? 'tw:font-semibold tw:text-[#067647]' : 'tw:text-[#b42318] tw:line-through'} style={{ overflowWrap: 'anywhere' }}>
        {children}
      </span>
    </div>
  );
}

function MistakeCard({ num, title, text, children }: { num: string; title: string; text: string; children: ReactNode }) {
  return (
    <div className="tw:flex tw:flex-col tw:gap-3.5 tw:rounded-[18px] tw:bg-white tw:p-5 tw:sm:p-[22px]">
      <div className="tw:flex tw:items-center tw:gap-2.5">
        <span className="tw:text-[30px] tw:leading-none tw:font-bold tw:text-[#e55942]">{num}</span>
        <h3 className="tw:m-0 tw:text-[17px] tw:font-bold tw:text-[#101828]">{title}</h3>
      </div>
      {children}
      <p className="tw:m-0 tw:text-[14px] tw:leading-relaxed tw:text-[#475467]">{text}</p>
    </div>
  );
}

const Pin = ({ color }: { color: string }) => <FontAwesomeIcon icon={faLocationDot} style={{ color, fontSize: 20 }} aria-hidden="true" />;

/**
 * Guide layout: hero with the AI assistant, interactive steps next to a sample screen, common mistakes,
 * official docs, CTA, next steps and all tools by profile journey.
 */
export default async function GuidePage({ slug, hl }: { slug: ToolSlug; hl: string }) {
  const guide = GUIDES[slug];
  const ns = `tools.${guide.ns}`;
  const t = await getTranslations('tools');
  const s = await getTranslations('tools.guide');
  const g = await getTranslations(ns);
  const links = getTool(slug)!.links as Record<string, string>;
  const mistakes = g.raw('mistakes.items') as Mistake[];

  return (
    <article className="tw:flex tw:flex-col">
      {/* Hero */}
      <section className={`${BLEED} tw:-mt-12 tw:bg-[#e5f0ec] tw:pt-12 tw:pb-14 tw:md:-mt-16 tw:md:pt-14 tw:md:pb-16`}>
        {/* .r365-ai-hero: slides left while the AI chat panel is open (globals.css) */}
        <div className="r365-ai-hero tw:mx-auto tw:flex tw:max-w-[820px] tw:flex-col tw:items-center tw:gap-5 tw:text-center">
          <nav aria-label="Breadcrumb" className="tw:text-[13px] tw:text-[#475467]">
            <Link href="/tools" className="tw:hover:underline">
              <span className="tw:text-[#475467]">{t('breadcrumb')}</span>
            </Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{t(`items.${slug}.title`)}</span>
          </nav>
          <h1
            className="tw:text-balance tw:text-[clamp(30px,4vw,42px)] tw:leading-[1.2] tw:font-bold tw:tracking-[-0.02em] tw:text-[#101828]"
            style={{ margin: 0 }}
          >
            {g('title')}
          </h1>
          <p className="tw:text-balance tw:m-0 tw:max-w-[640px] tw:text-[17px] tw:leading-[1.6] tw:text-[#475467]">{g('intro')}</p>
          <AiAssistantCard ns={ns} location={`${guide.ns}_hero`} />
          <a href="#steps" className="tw:group tw:flex tw:items-center tw:gap-2 tw:px-1 tw:py-2.5 tw:text-[15px] tw:font-semibold">
            <span className="tw:text-[#0d4640] tw:group-hover:text-[#145b53] tw:group-hover:underline tw:underline-offset-4">{g('toSteps')}</span>
            <FontAwesomeIcon icon={faArrowDown} className="tw:text-[#0d4640] tw:transition-transform tw:group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Steps + sample screen */}
      <section id="steps" className="tw:scroll-mt-24 tw:py-14 tw:md:py-16">
        <div className="tw:mb-7 tw:flex tw:flex-col tw:gap-2">
          <h2 className={`${H2} tw:text-[26px] tw:text-[#101828] tw:md:text-[30px]`}>{g('steps.title')}</h2>
          <p className="tw:m-0 tw:text-[16px] tw:text-[#475467]">{g('steps.text')}</p>
        </div>
        {guide.preview === 'schema' ? (
          <SchemaGuideSteps ns={ns} location={guide.ns} layout={guide.stepsLayout} icons={guide.stepIcons} />
        ) : guide.preview === 'map' ? (
          <MapGuideSteps ns={ns} location={guide.ns} layout={guide.stepsLayout} icons={guide.stepIcons} />
        ) : guide.preview === 'tracking' ? (
          <TrackingGuideSteps ns={ns} location={guide.ns} layout={guide.stepsLayout} icons={guide.stepIcons} />
        ) : guide.preview === 'calculator' ? (
          <ReviewCalculator />
        ) : (
          <GuideSteps ns={ns} preview={guide.preview} layout={guide.stepsLayout} icons={guide.stepIcons} location={guide.ns} />
        )}
      </section>

      {/* Common mistakes */}
      <section className={`${BLEED} tw:bg-[#0d4640] tw:py-14 tw:md:py-16`}>
        <div className="tw:mx-auto tw:flex tw:max-w-[1140px] tw:flex-col tw:gap-7">
          <div className="tw:flex tw:flex-wrap tw:items-end tw:justify-between tw:gap-4">
            <div className="tw:flex tw:flex-col tw:gap-2.5">
              <span className="tw:inline-flex tw:items-center tw:gap-1.5 tw:self-start tw:rounded-full tw:bg-[#e55942] tw:px-3 tw:py-1.5 tw:text-[13px] tw:font-bold tw:text-white">
                <FontAwesomeIcon icon={faTriangleExclamation} aria-hidden="true" />
                {s('mistakes.badge')}
              </span>
              <h2 className={`${H2} tw:text-[26px] tw:text-white tw:md:text-[32px]`}>{g('mistakes.title')}</h2>
            </div>
            <p className="tw:m-0 tw:max-w-[420px] tw:text-[15px] tw:leading-[1.6] tw:text-[#cfe3dc]">{g('mistakes.text')}</p>
          </div>

          <div className={`tw:grid tw:gap-5 ${mistakes.length === 2 ? 'tw:md:grid-cols-2' : 'tw:md:grid-cols-3'}`}>
            {mistakes.map((m, i) => (
              <MistakeCard key={m.title} num={String(i + 1).padStart(2, '0')} title={m.title} text={m.text}>
                {i === guide.pinsMistake ? (
                  <div className="tw:grid tw:grid-cols-2 tw:gap-2 tw:text-center tw:text-[13px]">
                    <div className="tw:flex tw:flex-col tw:items-center tw:gap-1.5 tw:rounded-[10px] tw:bg-[#fef3f2] tw:px-2 tw:py-2.5">
                      <span className="tw:flex tw:gap-0.5">
                        <Pin color="#b42318" />
                        <Pin color="#b42318" />
                      </span>
                      <span className="tw:font-semibold tw:text-[#b42318]">{m.bad}</span>
                    </div>
                    <div className="tw:flex tw:flex-col tw:items-center tw:gap-1.5 tw:rounded-[10px] tw:bg-[#ecfdf3] tw:px-2 tw:py-2.5">
                      <Pin color="#067647" />
                      <span className="tw:font-semibold tw:text-[#067647]">{m.ok}</span>
                    </div>
                  </div>
                ) : (
                  <div className="tw:flex tw:flex-col tw:gap-2 tw:text-[14px]">
                    <Example ok={false}>{m.bad}</Example>
                    <Example ok>{m.ok}</Example>
                  </div>
                )}
              </MistakeCard>
            ))}
          </div>

          <AskAiButton
            question={g('mistakes.askQuestion')}
            location={`${guide.ns}_mistakes`}
            className="tw:inline-flex tw:items-center tw:gap-2 tw:self-start tw:rounded-full tw:border tw:border-solid tw:border-[#4f7f78] tw:bg-transparent tw:px-[18px] tw:py-2.5 tw:text-left tw:text-[15px] tw:font-semibold tw:text-white tw:transition-colors tw:hover:border-white tw:hover:bg-white/10"
          >
            <ChatIcon />
            {g('mistakes.ask')}
          </AskAiButton>
        </div>
      </section>

      {/* Appendix: official Google docs */}
      <section className="tw:pt-14 tw:pb-6 tw:md:pt-16">
        <div className="tw:mx-auto tw:flex tw:max-w-[900px] tw:flex-col tw:gap-5 tw:rounded-md tw:border tw:border-[#e4e0d5] tw:bg-[#fbfaf6] tw:px-5 tw:py-8 tw:shadow-[0_1px_0_#e4e0d5,6px_6px_0_#f1eee6] tw:sm:px-12 tw:sm:py-10">
          <div className="tw:flex tw:items-baseline tw:justify-between tw:gap-4 tw:border-0 tw:border-b-2 tw:border-solid tw:border-[#0d4640] tw:pb-3">
            <h2 className={`${H2} tw:text-[20px] tw:text-[#0d4640] tw:sm:text-[22px]`}>{s('appendix.title')}</h2>
            <span className="tw:shrink-0 tw:text-[13px] tw:text-[#475467]">{s('appendix.tag')}</span>
          </div>
          <ul className="tw:m-0 tw:flex tw:list-none tw:flex-col tw:p-0">
            {guide.docs.map((key, i, arr) => (
              <li key={key} className={i < arr.length - 1 ? 'tw:border-0 tw:border-b tw:border-solid tw:border-[#ece8de]' : ''}>
                <a
                  href={localizedHelpUrl(links[key], hl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tw:group tw:flex tw:flex-wrap tw:items-baseline tw:gap-x-3 tw:gap-y-1 tw:py-3.5 tw:sm:flex-nowrap"
                >
                  <span className="tw:w-[52px] tw:flex-none tw:text-[14px] tw:font-bold tw:text-[#e55942]">PL.{i + 1}</span>
                  <span className="tw:min-w-0 tw:flex-1 tw:basis-[calc(100%-64px)] tw:text-[16px] tw:font-semibold tw:text-[#101828] tw:underline-offset-4 tw:group-hover:text-[#0d4640] tw:group-hover:underline tw:sm:flex-initial tw:sm:basis-auto">
                    {t(`items.${slug}.links.${key}`)}
                    <span className="tw:sr-only"> {s('appendix.newTab')}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="tw:hidden tw:flex-1 tw:-translate-y-1 tw:border-0 tw:border-b-2 tw:border-dotted tw:border-[#c9c3b3] tw:sm:block"
                  />
                  <span className="tw:ml-16 tw:text-[13px] tw:whitespace-nowrap tw:text-[#475467] tw:sm:ml-0">{g(`appendix.refs.${key}`)}</span>
                  <FontAwesomeIcon icon={faUpRightFromSquare} className="tw:text-[12px] tw:text-[#0d4640]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="tw:m-0 tw:text-[12px] tw:text-[#475467]">{s('appendix.note')}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="tw:py-10 tw:md:py-14">
        <div className="tw:flex tw:flex-col tw:items-start tw:gap-6 tw:rounded-[20px] tw:border tw:border-solid tw:border-[#efd9a9] tw:bg-[#fbebcb] tw:p-6 tw:sm:p-10 tw:md:flex-row tw:md:items-center tw:md:justify-between">
          <div className="tw:flex tw:max-w-[640px] tw:flex-col tw:gap-2">
            <h2 className={`${H2} tw:text-[24px] tw:text-[#0d4640] tw:md:text-[28px]`}>{s('cta.title')}</h2>
            <p className="tw:m-0 tw:text-[16px] tw:leading-[1.6] tw:text-[#475467]">{s('cta.text')}</p>
          </div>
          <ToolsCtaButton location={`tools_${guide.ns}`} />
        </div>
      </section>

      {/* Already have a profile? + all tools by journey */}
      <section className="tw:flex tw:flex-col tw:gap-8">
        <div className="tw:flex tw:flex-col tw:gap-[18px] tw:rounded-[20px] tw:bg-[#e5f0ec] tw:p-5 tw:sm:p-7">
          <div className="tw:flex tw:flex-col tw:gap-1">
            <span className="tw:text-[13px] tw:font-bold tw:tracking-[0.6px] tw:text-[#145b53]">{g('next.kicker')}</span>
            <h2 className={`${H2} tw:text-[24px] tw:text-[#0d4640] tw:md:text-[26px]`}>{g('next.title')}</h2>
          </div>
          <ul className="tw:m-0 tw:grid tw:list-none tw:gap-4 tw:p-0 tw:md:grid-cols-3">
            {guide.next.map((n, i) => (
              <li key={n} className="tw:flex">
                <Link
                  href={`/tools/${n}`}
                  className="tw:group tw:flex tw:w-full tw:flex-col tw:gap-2.5 tw:rounded-2xl tw:border tw:border-transparent tw:bg-white tw:p-5 tw:transition-[border-color,box-shadow,translate] tw:hover:-translate-y-0.5 tw:hover:border-[#b5d3c9] tw:hover:shadow-[0_12px_28px_rgba(13,70,64,.1)]"
                >
                  <span className="tw:text-[13px] tw:font-bold tw:text-[#e55942]">{i + 1}</span>
                  <span className="tw:text-[17px] tw:font-bold tw:text-[#101828]">{g(`next.items.${n}.title`)}</span>
                  <span className="tw:flex-1 tw:text-[14px] tw:leading-[1.55] tw:text-[#475467]">{g(`next.items.${n}.text`)}</span>
                  <span className="tw:inline-flex tw:items-center tw:gap-1.5 tw:text-[14px] tw:font-semibold tw:text-[#0d4640]">
                    {s('next.open')}
                    <FontAwesomeIcon icon={faArrowRight} className="tw:transition-transform tw:group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="tw:flex tw:flex-col tw:gap-[18px]">
          <h2 className={`${H2} tw:text-[22px] tw:text-[#101828]`}>{s('journey.title')}</h2>
          <div className="tw:grid tw:gap-6 tw:sm:grid-cols-2 tw:lg:grid-cols-4 tw:lg:gap-4">
            {JOURNEY.map((stage, i) => (
              <div key={stage.key} className="tw:flex tw:flex-col tw:gap-2.5">
                <div className="tw:flex tw:items-center tw:gap-2 tw:pt-3" style={{ borderTop: `3px solid ${stage.color}` }}>
                  <span
                    className="tw:flex tw:size-6 tw:items-center tw:justify-center tw:rounded-full tw:text-[12px] tw:font-bold"
                    style={{ background: stage.color, color: stage.numText }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="tw:m-0 tw:text-[15px] tw:font-bold tw:text-[#101828]">{s(`journey.stages.${stage.key}`)}</h3>
                </div>
                {stage.slugs.map((x) =>
                  x === slug ? (
                    <div
                      key={x}
                      aria-current="page"
                      className="tw:flex tw:justify-between tw:gap-2 tw:rounded-xl tw:border-2 tw:border-solid tw:border-[#0d4640] tw:bg-[#e5f0ec] tw:px-3.5 tw:py-3 tw:text-[14px] tw:font-semibold tw:text-[#101828]"
                    >
                      {t(`items.${x}.title`)}
                      <span className="tw:shrink-0 tw:text-[11px] tw:font-bold tw:text-[#0d4640] tw:uppercase">{s('journey.current')}</span>
                    </div>
                  ) : (
                    <Link
                      key={x}
                      href={`/tools/${x}`}
                      className="tw:rounded-xl tw:border tw:border-solid tw:border-[#eaecf0] tw:px-3.5 tw:py-3 tw:transition-colors tw:hover:border-[#b5d3c9] tw:hover:bg-[#f2f8f5]"
                    >
                      <span className="tw:text-[14px] tw:font-semibold tw:text-[#101828]">{t(`items.${x}.title`)}</span>
                    </Link>
                  ),
                )}
              </div>
            ))}
          </div>
          <AskAiButton
            question=""
            location={`${guide.ns}_journey`}
            className="tw:inline-flex tw:items-center tw:gap-2 tw:self-start tw:border-0 tw:bg-transparent tw:p-0 tw:text-left tw:text-[15px] tw:font-semibold tw:text-[#0d4640] tw:underline-offset-4 tw:hover:underline"
          >
            <ChatIcon />
            {s('journey.ask')}
          </AskAiButton>
        </div>
      </section>

      <AskAiToast />
    </article>
  );
}
