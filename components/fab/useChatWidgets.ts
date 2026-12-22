'use client';

import { useEffect, useState, type RefObject } from 'react';
import { track } from '@/lib/analytics';
import { setHtmlClass } from '@/lib/html-classes';

/*
 * Glue between the floating support cluster (.r365-fab) and two third-party chat widgets
 * whose DOM we don't own:
 *  - Zalo SDK bubble (.zalo-chat-widget, an iframe): parked inside the cluster via CSS
 *    classes on <html> (r365-zalo-slot / r365-zalo-ready / r365-zalo-hover).
 *  - Koriva AI launcher (.krv-launch inside an open shadow root): moved into the cluster
 *    slot with inline styles.
 * Everything here talks to foreign DOM, so it lives in effects with full cleanup.
 */

const HOVER_QUERY = '(hover: hover) and (pointer: fine)';

/** Zalo bubble: slot/ready/chat-open state + desktop hover (the iframe swallows mouse events). */
function useZaloSlot(fabRef: RefObject<HTMLElement | null>, enabled: boolean, setChatOpen: (v: boolean) => void) {
  const [hasSdk, setHasSdk] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const cleanups: (() => void)[] = [];
    // Turn the slot on before the SDK injects its bubble so it never flashes in its default corner.
    setHtmlClass('r365-zalo-slot', true);
    // r365-zalo-slot / r365-zalo-ready describe the Zalo widget, which outlives this component (it is kept
    // across language switches), so they are not removed on cleanup; only the hover flag is.
    cleanups.push(() => setHtmlClass('r365-zalo-hover', false));

    let tries = 0;
    const findTimer = setInterval(() => {
      const zw = document.querySelector<HTMLElement>('.zalo-chat-widget');
      if (!zw) {
        if (tries++ > 120) clearInterval(findTimer);
        return;
      }
      clearInterval(findTimer);
      setHasSdk(true);
      // The wrapper is 0px tall until the SDK has drawn its ~60px bubble -> only then show it.
      let readyTries = 0;
      const readyTimer = setInterval(() => {
        const h = zw.offsetHeight;
        if ((h > 0 && h <= 120 && zw.querySelector('iframe')) || readyTries++ > 300) {
          setHtmlClass('r365-zalo-ready', true);
          clearInterval(readyTimer);
        }
      }, 100);
      cleanups.push(() => clearInterval(readyTimer));
      // Taller than 120px = the chat panel is open (measure height: an empty wrapper is full-width).
      const sync = () => {
        const panelOpen = zw.offsetHeight > 120;
        setHtmlClass('r365-zalo-slot', !panelOpen);
        setChatOpen(panelOpen);
      };
      sync();
      const mo = new MutationObserver(sync);
      mo.observe(zw, { attributes: true, attributeFilter: ['style'] });
      window.addEventListener('resize', sync);
      cleanups.push(() => {
        mo.disconnect();
        window.removeEventListener('resize', sync);
      });
    }, 150);
    cleanups.push(() => clearInterval(findTimer));

    // Desktop hover on the bubble: the parent page gets no events once the pointer is over the iframe,
    // so decide by coordinates (with padding so the last visible mousemove still counts as "inside").
    if (window.matchMedia?.(HOVER_QUERY).matches) {
      const onMove = (e: MouseEvent) => {
        const z = document.querySelector<HTMLElement>('.zalo-chat-widget');
        const fab = fabRef.current;
        let inside = false;
        if (z && fab && z.offsetHeight <= 120) {
          const cs = getComputedStyle(z);
          const x2 = window.innerWidth - (parseFloat(cs.right) || 0);
          let y2 = window.innerHeight - (parseFloat(cs.bottom) || 0);
          if (fab.classList.contains('hover-open')) y2 += 68; // bubble is shifted down
          const pad = 14;
          inside = e.clientX >= x2 - z.offsetWidth - pad && e.clientX <= x2 + pad && e.clientY >= y2 - z.offsetHeight - pad && e.clientY <= y2 + pad;
        }
        setHtmlClass('r365-zalo-hover', inside);
      };
      document.addEventListener('mousemove', onMove, { passive: true });
      cleanups.push(() => document.removeEventListener('mousemove', onMove));
    }

    return () => cleanups.forEach((fn) => fn());
  }, [enabled, fabRef, setChatOpen]);

  return hasSdk;
}

/** Koriva launcher: adopt it into the cluster slot and keep it there across the widget's own re-renders. */
function useKorivaSlot(fabRef: RefObject<HTMLElement | null>, enabled: boolean, setChatOpen: (v: boolean) => void) {
  useEffect(() => {
    if (!enabled) return;
    const cleanups: (() => void)[] = [];
    let launch: HTMLElement | null = null;
    let hover = false;
    let panelOpen = false;
    let panelMode = false;

    const set = (prop: string, val: string) => {
      const style = launch!.style as unknown as Record<string, string>;
      if (style[prop] !== val) style[prop] = val;
    };
    const apply = () => {
      if (!launch) return;
      if (panelOpen) {
        // Panel open: launcher sits in the corner (it becomes the close button) and Koriva owns its opacity.
        set('right', '12px');
        set('bottom', '12px');
        set('transform', 'scale(1)');
        set('opacity', '');
        set('pointerEvents', 'auto');
        set('transitionDelay', '0ms');
        return;
      }
      // Koriva first draws a default teal icon, then swaps in the avatar: stay hidden until the image has loaded.
      const img = launch.querySelector('img');
      const on = !!(img && img.complete && img.naturalWidth);
      set('right', '22px');
      set('bottom', '240px');
      const shift = on && fabRef.current?.classList.contains('hover-open') ? 'translateY(68px) ' : '';
      set('transform', on ? shift + (hover ? 'scale(1.08)' : 'scale(1)') : 'translateY(132px) scale(.3)');
      set('boxShadow', on && hover ? '0 10px 22px rgba(0, 0, 0, .26)' : '');
      set('opacity', on ? '1' : '0');
      set('pointerEvents', on ? 'auto' : 'none');
      set('transitionDelay', on ? '60ms' : '0ms'); // delay only when popping out
    };
    const place = () => {
      if (!launch) return;
      if (panelOpen === panelMode) return apply();
      // Jump (no slide) when switching between "in cluster" and "next to the panel".
      panelMode = panelOpen;
      launch.style.transition = 'none';
      apply();
      void launch.offsetWidth;
      launch.style.transition = 'transform .32s cubic-bezier(.34, 1.4, .64, 1), opacity .2s';
    };

    const adopt = () => {
      const host = document.querySelector('[data-koriva-widget]');
      const el = host?.shadowRoot?.querySelector<HTMLElement>('.krv-launch');
      if (!el) return false;
      launch = el;
      // First placement without transition, otherwise the icon visibly slides from the corner.
      el.style.transition = 'none';
      apply();
      void el.offsetWidth;
      el.style.transition = 'transform .32s cubic-bezier(.34, 1.4, .64, 1), opacity .2s, box-shadow .2s ease';

      const onEnter = () => ((hover = true), place());
      const onLeave = () => ((hover = false), place());
      const onClick = () => track('koriva_click', { koriva_location: 'floating' });
      if (window.matchMedia?.(HOVER_QUERY).matches) {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      }
      el.addEventListener('click', onClick);
      el.addEventListener('load', place, true);
      // Koriva rewrites the launcher's style/content when the panel opens/closes or the avatar loads.
      const styleObs = new MutationObserver(place);
      styleObs.observe(el, { attributes: true, attributeFilter: ['style'] });
      const contentObs = new MutationObserver(place);
      contentObs.observe(el, { childList: true, subtree: true });
      // The panel is created on first open -> watch the whole shadow root.
      const root = el.getRootNode() as ShadowRoot;
      // Koriva's preview bubble ("Khi nào tiện…") opens above the launcher's default corner, which in the cluster
      // is the Zalo bubble's slot, and Zalo (same z-index, later in the DOM) covered its text -> raise it.
      if (!root.querySelector('style[data-r365]')) {
        const css = document.createElement('style');
        css.dataset.r365 = '';
        css.textContent = '.krv-peek{z-index:2147483647!important}';
        root.appendChild(css);
      }
      const watchPanel = () => {
        panelOpen = !!root.querySelector('.krv-frame.krv-open');
        setChatOpen(panelOpen);
        // Koriva only (not Zalo): the tools page makes room for its panel and the AI card shows the chat state.
        setHtmlClass('r365-koriva-open', panelOpen);
        place();
      };
      const panelObs = new MutationObserver(watchPanel);
      panelObs.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
      watchPanel();
      cleanups.push(() => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
        el.removeEventListener('click', onClick);
        el.removeEventListener('load', place, true);
        styleObs.disconnect();
        contentObs.disconnect();
        panelObs.disconnect();
        setHtmlClass('r365-koriva-open', false);
      });
      return true;
    };

    // Catch the widget as soon as it injects its host (before the next paint), with polling as a fallback.
    let tries = 0;
    const seekObs = new MutationObserver(() => adopt() && stopSeeking());
    const seekTimer = setInterval(() => (adopt() || tries++ > 120) && stopSeeking(), 150);
    const stopSeeking = () => {
      seekObs.disconnect();
      clearInterval(seekTimer);
    };
    if (!adopt()) seekObs.observe(document.documentElement, { childList: true, subtree: true });
    else stopSeeking();
    cleanups.push(stopSeeking);

    return () => cleanups.forEach((fn) => fn());
  }, [enabled, fabRef, setChatOpen]);
}

/**
 * Wires both widgets to the FAB. Returns whether the Zalo SDK bubble exists (adds .has-zalo-sdk).
 * Also maintains html.r365-chat-open while either chat panel is open.
 */
export function useChatWidgets(fabRef: RefObject<HTMLElement | null>, enabled: boolean) {
  const [zaloChat, setZaloChat] = useState(false);
  const [korivaChat, setKorivaChat] = useState(false);
  const hasZaloSdk = useZaloSlot(fabRef, enabled, setZaloChat);
  useKorivaSlot(fabRef, enabled, setKorivaChat);

  const chatOpen = zaloChat || korivaChat;
  useEffect(() => {
    setHtmlClass('r365-chat-open', chatOpen);
  }, [chatOpen]);

  return hasZaloSdk;
}
