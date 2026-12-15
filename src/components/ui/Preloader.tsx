"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getPending, subscribePending } from "@/lib/apiActivity";
import Link from "next/link";

const SETTLE_MS = 300; // no new request for this long after the last one finished = the page has loaded
const MAX_MS = 12000; // never keep the visitor waiting longer than this, even if the API is slow or down

// Full-screen loader: shown on the first load and on every page change, hidden once the page's API requests are done.
export default function Preloader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true); // true on the server too, so the page never flashes unloaded
  const [mounted, setMounted] = useState(true); // stays in the DOM while it fades out

  useEffect(() => {
    setVisible(true);
    setMounted(true);

    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    const check = () => {
      clearTimeout(settleTimer);
      if (getPending() === 0) {
        settleTimer = setTimeout(() => {
          if (getPending() === 0) setVisible(false);
        }, SETTLE_MS);
      }
    };
    const unsubscribe = subscribePending(check);
    const cap = setTimeout(() => setVisible(false), MAX_MS);
    check(); // pages without any API call are hidden right after the settle time

    return () => {
      unsubscribe();
      clearTimeout(settleTimer);
      clearTimeout(cap);
    };
  }, [pathname]);

  useEffect(() => {
    if (visible) return;
    const t = setTimeout(() => setMounted(false), 500); // after the fade
    return () => clearTimeout(t);
  }, [visible]);

  if (!mounted) return null;

  return (
    <div className={`preloader${visible ? "" : " preloader--hide"}`} role="status" aria-live="polite" aria-label="Loading">
      <div className="preloader__box">
        <img src="/assets/images/logo.gif" alt="Moms Pops Tots" width="200" />
        {/*<span className="preloader__spinner" aria-hidden="true" />*/}
        {/*<span className="preloader__text">Loading...</span>*/}
      </div>
    </div>
  );
}
