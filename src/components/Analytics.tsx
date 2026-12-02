"use client";

import { AFFILIATE_CODE } from "@/hooks/use-affiliate-code-session-storage";
import { trackEvent } from "@/lib/analytics";
import {
  addEntrySource,
  recordEntrySource,
  touchEntrySource,
} from "@/lib/console-source";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { useEffect } from "react";

function getLinkArea(anchor: HTMLAnchorElement) {
  const areaElement = anchor.closest("[data-area]");
  if (areaElement) {
    return areaElement.getAttribute("data-area");
  }
  if (anchor.closest("header")) {
    return "header";
  }
  if (anchor.closest("footer")) {
    return "footer";
  }
  return window.location.pathname;
}

function findAnchor(event: Event): HTMLAnchorElement | null {
  const target = event.target;
  if (!(target instanceof Element)) {
    return null;
  }
  return target.closest<HTMLAnchorElement>("a[href]");
}

function trackAnchor(anchor: HTMLAnchorElement) {
  // The link as written, not as decorateConsoleLink rewrote it on pointerdown:
  // the added source params differ per visitor and would split the report.
  const href =
    anchor.dataset.originalHref ?? anchor.getAttribute("href") ?? "";
  const product = anchor
    .closest("[data-product]")
    ?.getAttribute("data-product");
  const plan = anchor.closest("[data-plan]")?.getAttribute("data-plan");

  trackEvent("link_click", {
    link_url: href,
    link_text: (anchor.textContent ?? "").trim().slice(0, 100),
    link_area: getLinkArea(anchor),
    ...(product ? { product } : {}),
    ...(plan ? { plan } : {}),
  });
}

// Add the affiliate code and the visit's source to console links before navigation
function decorateConsoleLink(anchor: HTMLAnchorElement) {
  let url: URL;
  try {
    // From the link as written each time, so a source that has since expired
    // is not left on a link decorated earlier.
    url = new URL(anchor.dataset.originalHref ?? anchor.href, window.location.href);
  } catch {
    return;
  }
  if (url.hostname !== "console.upstash.com") {
    return;
  }
  try {
    const affiliateCode = sessionStorage.getItem(AFFILIATE_CODE);
    if (affiliateCode && !url.searchParams.has(AFFILIATE_CODE)) {
      url.searchParams.set(AFFILIATE_CODE, affiliateCode);
    }
  } catch {
    // sessionStorage unavailable
  }
  addEntrySource(url);
  if (url.href !== anchor.href) {
    anchor.dataset.originalHref ??= anchor.getAttribute("href") ?? "";
    anchor.href = url.href;
  }
}

function onDocumentClick(event: MouseEvent) {
  touchEntrySource();
  const anchor = findAnchor(event);
  if (!anchor) {
    return;
  }
  trackAnchor(anchor);
  decorateConsoleLink(anchor);
}

// Middle clicks fire auxclick, not click. Track them too since they
// open the link in a new tab.
function onDocumentAuxClick(event: MouseEvent) {
  if (event.button !== 1) {
    return;
  }
  const anchor = findAnchor(event);
  if (!anchor) {
    return;
  }
  trackAnchor(anchor);
}

// Rewrite the href before any navigation can start, so middle clicks and
// right click > "Open in new tab" also carry the affiliate code and source.
function onDocumentPointerDown(event: PointerEvent) {
  const anchor = findAnchor(event);
  if (anchor) {
    decorateConsoleLink(anchor);
  }
}

export default function Analytics() {
  useEffect(() => {
    recordEntrySource();
    document.addEventListener("click", onDocumentClick, true);
    document.addEventListener("auxclick", onDocumentAuxClick, true);
    document.addEventListener("pointerdown", onDocumentPointerDown, true);
    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      document.removeEventListener("auxclick", onDocumentAuxClick, true);
      document.removeEventListener("pointerdown", onDocumentPointerDown, true);
    };
  }, []);

  return <VercelAnalytics />;
}
