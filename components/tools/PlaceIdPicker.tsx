'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationCrosshairs, faXmark } from '@fortawesome/free-solid-svg-icons';
import { inputClass } from './ui';

/** Google's own hosted "Place ID Finder" sample (the iframe used on developers.google.com; it allows framing). */
const FINDER_SRC = 'https://maps-docs-team.web.app/samples/places-placeid-finder/dist/';

/**
 * Icon button (sits inside the Place ID input) that opens a modal with Google's Place ID Finder in an iframe.
 * The iframe is cross-origin, so the ID can't be read automatically: the user copies it from the map's info
 * window and pastes it into the modal's field; "Use" hands it back to the form.
 * Native <dialog> + showModal(): focus trap, Esc to close and the top layer come for free.
 */
export default function PlaceIdPicker({ onPick }: { onPick: (id: string) => void }) {
  const t = useTranslations('tools.tracking.picker');
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false); // load the (heavy) map only after the first open
  const [value, setValue] = useState('');
  const [loaded, setLoaded] = useState(false); // iframe finished loading -> fade it in

  const close = () => dialog.current?.close();
  const open = () => {
    setOpened(true);
    setValue('');
    dialog.current?.showModal();
    // lock page scroll; keep the scrollbar's space so the page behind doesn't jump sideways
    const html = document.documentElement;
    html.style.scrollbarGutter = 'stable';
    html.style.overflow = 'hidden';
  };
  // restore page scroll whenever the dialog closes (button, Esc or backdrop)
  useEffect(() => {
    const d = dialog.current;
    const onClose = () => {
      document.documentElement.style.overflow = '';
      document.documentElement.style.scrollbarGutter = '';
    };
    d?.addEventListener('close', onClose);
    return () => {
      d?.removeEventListener('close', onClose);
      onClose();
    };
  }, []);

  const id = value.trim();
  const apply = () => {
    if (!id) return;
    onPick(id);
    close();
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={t('open')}
        title={t('open')}
        className="tw:absolute tw:top-1/2 tw:right-1.5 tw:inline-flex tw:h-9 tw:w-9 tw:-translate-y-1/2 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-lg tw:border-0 tw:bg-[#e5f0ec] tw:text-[15px] tw:text-[#0d4640] tw:transition-colors tw:hover:bg-[#0d4640] tw:hover:text-white tw:focus-visible:outline-2 tw:focus-visible:outline-offset-2 tw:focus-visible:outline-[#0d4640]"
      >
        <FontAwesomeIcon icon={faLocationCrosshairs} aria-hidden="true" />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="place-id-picker-title"
        // click on the backdrop (= the dialog element itself, outside the panel) closes it
        onClick={(e) => e.target === e.currentTarget && close()}
        className="tw:m-auto tw:h-[min(760px,calc(100dvh-24px))] tw:max-h-none tw:w-[min(960px,calc(100vw-24px))] tw:max-w-none tw:overflow-hidden tw:rounded-3xl tw:border-0 tw:bg-white tw:p-0 tw:text-[#17231f] tw:shadow-[0_30px_80px_rgba(15,42,39,.35)] tw:backdrop:bg-[#0f2a27a6] tw:backdrop:backdrop-blur-[2px] tw:transition-[opacity,scale] tw:duration-200 tw:ease-out tw:starting:open:scale-[.97] tw:starting:open:opacity-0 tw:backdrop:transition-opacity tw:backdrop:duration-200 tw:starting:open:backdrop:opacity-0 tw:motion-reduce:transition-none"
      >
        <div className="tw:flex tw:h-full tw:flex-col">
          <header className="tw:flex tw:items-start tw:gap-3 tw:border-b tw:border-[#0d46401a] tw:px-5 tw:py-4 tw:sm:px-6">
            <span
              aria-hidden="true"
              className="tw:mt-0.5 tw:inline-flex tw:h-9 tw:w-9 tw:shrink-0 tw:items-center tw:justify-center tw:rounded-full tw:bg-[#0d4640] tw:text-[15px] tw:text-white"
            >
              <FontAwesomeIcon icon={faLocationCrosshairs} />
            </span>
            <div className="tw:min-w-0 tw:flex-1">
              <h2 id="place-id-picker-title" className="tw:m-0 tw:text-[18px] tw:font-extrabold tw:leading-tight">
                {t('title')}
              </h2>
              <p className="tw:mt-1 tw:mb-0 tw:text-[13.5px] tw:leading-relaxed tw:text-[#52615c]">{t('help')}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={t('close')}
              className="tw:inline-flex tw:h-9 tw:w-9 tw:shrink-0 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-full tw:border-0 tw:bg-[#f7f4ed] tw:text-[16px] tw:text-[#52615c] tw:transition-colors tw:hover:bg-[#0d46401a] tw:hover:text-[#17231f]"
            >
              <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
            </button>
          </header>

          <div className="tw:relative tw:min-h-0 tw:flex-1 tw:bg-[#e5f0ec]">
            {/* loading indicator under the iframe, until the map page has loaded */}
            {!loaded && (
              <div className="tw:absolute tw:inset-0 tw:flex tw:items-center tw:justify-center" role="status">
                <span className="tw:h-9 tw:w-9 tw:animate-spin tw:rounded-full tw:border-[3px] tw:border-solid tw:border-[#0d464026] tw:border-t-[#0d4640]" />
                <span className="tw:sr-only">{t('loading')}</span>
              </div>
            )}
            {opened && (
              <iframe
                src={FINDER_SRC}
                title={t('title')}
                onLoad={() => setLoaded(true)}
                className={`tw:absolute tw:inset-0 tw:h-full tw:w-full tw:border-0 tw:transition-opacity tw:duration-300 ${loaded ? 'tw:opacity-100' : 'tw:opacity-0'}`}
                allow="geolocation"
              />
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              apply();
            }}
            className="tw:flex tw:flex-col tw:gap-2.5 tw:border-t tw:border-[#0d46401a] tw:bg-[#f7f4ed] tw:px-5 tw:py-4 tw:sm:px-6"
          >
            <div className="tw:flex tw:flex-col tw:gap-3 tw:sm:flex-row tw:sm:items-center">
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={t('paste')}
                aria-label={t('paste')}
                spellCheck={false}
                className={`${inputClass} tw:sm:flex-1`}
                style={{ fontFamily: 'var(--font-ibm-plex-mono), monospace' }}
              />
              <div className="tw:flex tw:items-center">
                <button
                  type="submit"
                  disabled={!id}
                  // Same button as the header "Free diagnosis" CTA: .button.button-small (coral, 13px/700) + .cta-wave
                  // (teal wave on hover). Inline: keep the desktop size on phones too, no header margin.
                  className="button button-small cta-wave tw:w-full tw:shrink-0 tw:cursor-pointer tw:whitespace-nowrap tw:border-0 tw:sm:w-auto"
                  style={{ marginLeft: 0, minHeight: 42, fontSize: 13 }}
                >
                  {t('use')}
                </button>
              </div>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
