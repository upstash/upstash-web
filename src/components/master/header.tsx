"use client";

import Button from "@/components/button";
import Container from "@/components/container";
import { Logo } from "@/components/logo";
import { useGetAffiliateCodeFromApi } from "@/hooks/use-affiliate-code";
import { useConsoleSignedIn } from "@/hooks/use-console-signed-in";
import cx from "@/utils/cx";
import { useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { HTMLProps, useState } from "react";
import { AnnouncementBanner } from "../announcement-banner";
import NewNavigation from "./new-nav";

export default function Header({ className, ...props }: HTMLProps<any>) {
  const segment = useSelectedLayoutSegment();
  const { affiliateCode } = useGetAffiliateCodeFromApi();
  const signedIn = useConsoleSignedIn();
  const [fix, setFix] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setFix(latest > 10);
  });

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 hidden bg-transparent md:block",
        segment === "pricing" && "absolute",
        fix && "bg-bg shadow",
        className,
      )}
      {...props}
    >
      <AnnouncementBanner />
      <Container>
        <div
          className={cx(
            "flex items-center py-5 md:grid md:grid-cols-6",
            "border-b border-b-white/5",
          )}
        >
          <div className="flex">
            <Link href="/">
              <Logo />
            </Link>
          </div>

          <div className="col-span-4">
            <NewNavigation />
          </div>

          <div className="flex justify-end">
            <Button asChild variant={fix ? "primary" : "default"}>
              <a
                target="_self"
                href={
                  affiliateCode
                    ? `https://console.upstash.com/?code=${affiliateCode}`
                    : "https://console.upstash.com"
                }
              >
                {signedIn ? "Dashboard" : "Login"}
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}
