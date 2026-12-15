"use client";

import { useRef } from "react";
import Script from "next/script";

type CalendlyApi = {
  initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void;
};

declare global {
  interface Window {
    Calendly?: CalendlyApi;
  }
}

// Calendly inline booking widget.
// The script loads once; onReady runs after it loads and again on every re-mount (route changes),
// so the widget is rebuilt each time instead of relying on Calendly's one-off page scan.
// Widget height per screen width (px). Edit these numbers to fit the green box:
// `height` is used above 1800px, the media queries below take over on smaller screens.
const HEIGHT_1800 = 470; // 1800px and below
const HEIGHT_1400 = 470; // 1400px and below

export default function CalendlyEmbed({ url, height = 530 }: { url: string; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const init = () => {
    const el = ref.current;
    if (!el || !window.Calendly) return;
    el.innerHTML = ""; // avoid a second iframe when re-mounted
    window.Calendly.initInlineWidget({ url, parentElement: el });
  };

  return (
    <>
      {/* not "calendly-inline-widget": Calendly auto-scans that class and expects a data-url on it */}
      {/* height comes from CSS (not an inline style) so the media queries can change it per screen size */}
      <style>{`
        .calendly-embed { min-width: 320px; height: ${height}px; }
        @media (max-width: 1800px) { .calendly-embed { height: ${HEIGHT_1800}px; } }
        @media (max-width: 1400px) { .calendly-embed { height: ${HEIGHT_1400}px; } }
      `}</style>
      <div ref={ref} className="calendly-embed" />
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="afterInteractive" onReady={init} />
    </>
  );
}
