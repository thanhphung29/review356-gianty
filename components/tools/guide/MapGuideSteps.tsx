"use client";

import { useTranslations } from "next-intl";
import {
  MapQueryField,
  MapSizeFields,
  embedSrc,
  useMapEmbed,
} from "@/components/tools/MapEmbedGenerator";
import { CopyButton } from "@/components/tools/ui";
import GuideSteps from "./GuideSteps";
import { Zone } from "./previews";

const MONO = { fontFamily: "var(--font-ibm-plex-mono), monospace" } as const;
/** Steps: 1 name + address → the pin, 2 size + zoom → the map frame, 3 copy + paste → the code. */
const ZONES = [["pin"], ["frame"], ["code"]] as const;

/** Sketch of a map (from the design), shown until a business is entered. */
function MapSketch({ pinOn, label }: { pinOn: boolean; label: string }) {
  return (
    <div className="tw:absolute tw:inset-0 tw:bg-[#e8efe3]" aria-hidden="true">
      <div className="tw:absolute tw:inset-x-0 tw:top-[120px] tw:h-[22px] tw:bg-white" />
      <div className="tw:absolute tw:inset-y-0 tw:left-[62%] tw:w-[18px] tw:bg-white" />
      <div className="tw:absolute tw:top-[30px] tw:left-[8%] tw:h-[70px] tw:w-[120px] tw:rounded-md tw:bg-[#d5e3cc]" />
      <div className="tw:absolute tw:top-[170px] tw:left-[70%] tw:h-[90px] tw:w-[110px] tw:rounded-md tw:bg-[#d5e3cc]" />
      <Zone
        on={pinOn}
        className="tw:absolute tw:top-[68px] tw:left-[40%] tw:flex tw:-translate-x-1/2 tw:flex-col tw:items-center tw:gap-1 tw:rounded-[10px] tw:p-1"
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="#d92d20"
          stroke="#fff"
          strokeWidth="1.5"
        >
          <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
        </svg>
        <span className="tw:rounded-md tw:bg-white tw:px-2 tw:py-0.5 tw:text-[12px] tw:font-bold tw:whitespace-nowrap tw:text-[#101828]">
          {label}
        </span>
      </Zone>
    </div>
  );
}

/** Map embed guide: the fields live in steps 1–2; the map preview and the embed code (live) on the right. */
export default function MapGuideSteps({
  ns,
  location,
}: {
  ns: string;
  location: string;
}) {
  const t = useTranslations(ns);
  const te = useTranslations("tools.embed");
  const state = useMapEmbed();
  const { previewQuery, w, h, zoom, code, placeholder } = state;

  return (
    <GuideSteps
      ns={ns}
      location={location}
      zones={ZONES}
      extra={(i) =>
        i === 0 ? (
          <MapQueryField state={state} />
        ) : i === 1 ? (
          <MapSizeFields state={state} />
        ) : null
      }
      side={(on) => (
        <>
          {/* Preview: a sketch until a business is entered, then the real Google map. Fixed height so the code
              below doesn't move; the chosen size and zoom are shown in the corner. */}
          <Zone
            on={on("frame") || (!!previewQuery && on("pin"))}
            className="tw:relative tw:h-[300px] tw:overflow-hidden tw:rounded-[14px] tw:border tw:border-solid tw:border-[#eaecf0] tw:bg-[#e8efe3]"
          >
            {previewQuery ? (
              <iframe
                title={te("preview")}
                src={embedSrc(previewQuery, zoom)}
                className="tw:absolute tw:inset-0 tw:size-full tw:border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <MapSketch pinOn={on("pin")} label={t("preview.sample")} />
            )}
            <span className="tw:pointer-events-none tw:absolute tw:right-2.5 tw:bottom-2.5 tw:rounded-md tw:bg-white tw:px-2 tw:py-1 tw:text-[11px] tw:text-[#344054] tw:shadow-sm">
              {w} × {h}
              {/^\d+$/.test(h) ? "px" : ""} · zoom {zoom}
            </span>
          </Zone>

          <Zone
            on={on("code")}
            className="tw:flex tw:flex-col tw:gap-1.5 tw:rounded-xl"
          >
            <div className="tw:flex tw:items-center tw:justify-between tw:gap-3">
              <span className="tw:text-[13px] tw:font-semibold tw:text-[#344054]">
                {te("result")}
              </span>
              <CopyButton text={code} />
            </div>
            {/* Same block as the other tools: the code shape is shown dimmed until a business is entered. */}
            <pre className="code-scroll tw:m-0 tw:max-h-[240px] tw:overflow-auto tw:rounded-xl tw:bg-[#0f2a27] tw:p-4 tw:text-[12.5px] tw:leading-relaxed tw:break-all tw:whitespace-pre-wrap tw:text-[#e5f0ec]">
              <code
                className={
                  code ? undefined : "tw:select-none tw:text-[#e5f0ec73]"
                }
                aria-hidden={code ? undefined : true}
                style={MONO}
              >
                {code || placeholder}
              </code>
            </pre>
          </Zone>
        </>
      )}
    />
  );
}
