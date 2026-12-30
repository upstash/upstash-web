"use client";

import { grantAnalyticsConsent } from "@/lib/analytics";
import { useGlobalStore } from "@/lib/global-store";
import cx from "@/utils/cx";
import { IconX } from "@tabler/icons-react";
import { useEffect, useState } from "react";

const PolicyLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="underline underline-offset-2 hover:no-underline"
  >
    {children}
  </a>
);

/**
 * The site's single bottom overlay. It carries two independent notices —
 * cookie consent (EU, UK and Swiss visitors only) and the terms-update
 * acknowledgement (everyone) — so that they can never stack on top of each
 * other. Each notice keeps its own trigger and its own persistence:
 *
 * - cookie consent shows while `cookieConsent === "pending-eu"`; only Accept
 *   grants it. Closing hides the banner for this page view only, so consent is
 *   asked again on the next visit.
 * - the terms notice shows while `isTermsUpdateAcknowledged` is false, and any
 *   dismissal (Accept or close) acknowledges it for good — the user has seen it.
 */
export const NoticeBanner = () => {
  const {
    cookieConsent,
    setCookieConsent,
    isTermsUpdateAcknowledged,
    setIsTermsUpdateAcknowledged,
    isHydrated,
  } = useGlobalStore();
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (!isHydrated) return;

    // No need to check location if consent is already granted or pending-eu
    if (cookieConsent !== "pending") return;

    async function checkLocation() {
      const res = await fetch("/api/geolocation");

      const data = await res.json();

      if (data.isEuropean) {
        setCookieConsent("pending-eu");
      } else {
        setCookieConsent("granted");
      }
    }

    checkLocation();
  }, [isHydrated, cookieConsent, setCookieConsent]);

  const showCookies = isHydrated && cookieConsent === "pending-eu";
  const showTerms = isHydrated && !isTermsUpdateAcknowledged;

  if (closed || (!showCookies && !showTerms)) return;

  const acknowledgeTerms = () => {
    if (showTerms) setIsTermsUpdateAcknowledged(true);
  };

  return (
    <div
      className={cx(
        // Below lg it is a compact pill, not a full-width bar, because the
        // Intercom chat launcher (48px, 20px in) sits in the bottom-right
        // corner. The max width keeps the pill from reaching it.
        "fixed bottom-[18px] left-3 z-50 flex max-w-[calc(100vw-5.25rem)] items-center gap-2",
        "rounded-3xl border border-zinc-200 bg-white py-1.5 pl-4 pr-1.5 shadow-lg",
        "text-[13px] leading-[18px] text-zinc-700",
        "dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300",
        // mx-auto rather than left-1/2, so shrink-to-fit gets the whole viewport
        // to measure against and the text stays on one line
        "lg:inset-x-0 lg:bottom-4 lg:gap-3 lg:mx-auto lg:w-fit lg:max-w-none",
      )}
    >
      <p className="lg:hidden">
        {showCookies ? (
          <>
            We use cookies.
            <br />
            {showTerms ? (
              <>
                <PolicyLink href="/trust/privacy.pdf">Privacy</PolicyLink>,{" "}
                <PolicyLink href="/trust/terms.pdf">updated Terms</PolicyLink>
              </>
            ) : (
              <PolicyLink href="/trust/privacy.pdf">Privacy policy</PolicyLink>
            )}
          </>
        ) : (
          <>
            We updated our
            <br />
            <PolicyLink href="/trust/terms.pdf">Terms of Service</PolicyLink>
          </>
        )}
      </p>
      <p className="hidden lg:block">
        {showCookies && showTerms ? (
          // Folded into one sentence so the banner stays a single line:
          // "updated" carries the terms notice.
          <>
            We use cookies to improve your experience. Read our updated{" "}
            <PolicyLink href="/trust/terms.pdf">Terms of Service</PolicyLink>{" "}
            and our{" "}
            <PolicyLink href="/trust/privacy.pdf">Privacy Policy</PolicyLink>.
          </>
        ) : showTerms ? (
          <>
            Our{" "}
            <PolicyLink href="/trust/terms.pdf">Terms of Service</PolicyLink>{" "}
            have been updated.
          </>
        ) : (
          <>
            We use cookies to improve your experience. Read our{" "}
            <PolicyLink href="/trust/privacy.pdf">privacy policy.</PolicyLink>
          </>
        )}
      </p>

      <div className="flex shrink-0 items-center gap-0.5">
        {showCookies && (
          <button
            onClick={() => {
              setCookieConsent("granted");
              grantAnalyticsConsent();
              acknowledgeTerms();
            }}
            className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-medium leading-5 text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-400 dark:text-zinc-950 dark:hover:bg-emerald-300"
          >
            Accept
          </button>
        )}
        <button
          onClick={() => {
            acknowledgeTerms();
            setClosed(true);
          }}
          aria-label="Dismiss"
          className="flex size-7 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <IconX size={15} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
};
