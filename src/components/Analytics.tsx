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
  const href = writtenHref(anchor);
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

/**
 * The link as the page wrote it. decorateConsoleLink keeps that in
 * `data-original-href`, but only while the href is still the one it set: React
 * may since have given the link a new href (the home page's product tabs swap
 * one link between products), and that new one is the link as written.
 */
function writtenHref(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute("href") ?? "";
  const { originalHref, decoratedHref } = anchor.dataset;
  return originalHref !== undefined && href === decoratedHref
    ? originalHref
    : href;
}

// Add the affiliate code and the visit's source to console links before navigation
function decorateConsoleLink(anchor: HTMLAnchorElement) {
  const written = writtenHref(anchor);
  let url: URL;
  try {
    // From the link as written each time, so a source that has since expired
    // is not left on a link decorated earlier.
    url = new URL(written, window.location.href);
  } catch {
    return;
  }
  if (url.hostname !== "console.upstash.com") {
    return;
  }
  const plain = url.href;
  try {
    const affiliateCode = sessionStorage.getItem(AFFILIATE_CODE);
    if (affiliateCode && !url.searchParams.has(AFFILIATE_CODE)) {
      url.searchParams.set(AFFILIATE_CODE, affiliateCode);
    }
  } catch {
    // sessionStorage unavailable
  }
  addEntrySource(url);
  if (url.href === plain) {
    // Nothing to add (any more): put the link back as written.
    if (anchor.getAttribute("href") !== written) {
      anchor.setAttribute("href", written);
    }
    delete anchor.dataset.originalHref;
    delete anchor.dataset.decoratedHref;
    return;
  }
  anchor.dataset.originalHref = written;
  anchor.dataset.decoratedHref = url.href;
  anchor.setAttribute("href", url.href);
}

function onDocumentClick(event: MouseEvent) {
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
// "Open in new tab" from the context menu (also opened from the keyboard) also
// carry the affiliate code and source.
function onDocumentPointerDown(event: MouseEvent) {
  const anchor = findAnchor(event);
  if (anchor) {
    decorateConsoleLink(anchor);
  }
}

// Reading, scrolling and keyboard navigation keep the visit's source alive.
const ACTIVITY_EVENTS = ["pointerdown", "keydown", "scroll"] as const;

export default function Analytics() {
  useEffect(() => {
    recordEntrySource();
    document.addEventListener("click", onDocumentClick, true);
    document.addEventListener("auxclick", onDocumentAuxClick, true);
    document.addEventListener("pointerdown", onDocumentPointerDown, true);
    document.addEventListener("contextmenu", onDocumentPointerDown, true);
    for (const type of ACTIVITY_EVENTS) {
      document.addEventListener(type, touchEntrySource, {
        capture: true,
        passive: true,
      });
    }
    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      document.removeEventListener("auxclick", onDocumentAuxClick, true);
      document.removeEventListener("pointerdown", onDocumentPointerDown, true);
      document.removeEventListener("contextmenu", onDocumentPointerDown, true);
      for (const type of ACTIVITY_EVENTS) {
        document.removeEventListener(type, touchEntrySource, true);
      }
    };
  }, []);

  return <VercelAnalytics />;
}
