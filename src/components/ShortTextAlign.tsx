"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Justified text only looks right over several lines: on one- or two-line text
 * (box captions, card texts, short subtexts) it stretches the word gaps. This
 * measures every justified paragraph/list item at the current screen size and,
 * when it wraps to 2 lines or fewer, switches it to normal alignment: the
 * paragraph's last-line alignment if one is set (e.g. right on the About
 * timeline, centred on Processes), otherwise left. Re-checked on resize, page
 * change and after fonts load, so phones, tablets and desktops each get the
 * right result.
 */
const MAX_LINES = 2;
const MARK = "shortAlign";

function apply() {
  const els = document.querySelectorAll<HTMLElement>("main p, main li, footer p, footer li");
  // Undo earlier decisions first so every element is measured in its natural state.
  els.forEach((el) => {
    if (el.dataset[MARK]) {
      el.style.textAlign = "";
      delete el.dataset[MARK];
    }
  });
  els.forEach((el) => {
    const cs = getComputedStyle(el);
    if (cs.textAlign !== "justify" || el.clientHeight === 0) return;
    const lh = parseFloat(cs.lineHeight);
    const lineHeight = Number.isFinite(lh) ? lh : parseFloat(cs.fontSize) * 1.2;
    const padding = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const lines = Math.round((el.clientHeight - padding) / lineHeight);
    if (lines > MAX_LINES) return;
    const last = cs.textAlignLast;
    el.style.textAlign = last && last !== "auto" && last !== "justify" ? last : "left";
    el.dataset[MARK] = "1";
  });
}

export default function ShortTextAlign() {
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const run = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(apply);
    };
    run();
    const late = window.setTimeout(run, 600); // after client-rendered sections settle
    document.fonts?.ready.then(run).catch(() => {});

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(run, 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(late);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  return null;
}
