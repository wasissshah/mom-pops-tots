"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const PIXEL_ID = "2479020026261466";

declare global {
    interface Window { fbq?: (...args: unknown[]) => void; }
}

// fbq('track', 'Lead') – sent after an event registration is submitted successfully (RegisterForm).
// Does nothing if the pixel is blocked (ad blocker) or not loaded yet.
export function trackLead() {
    window.fbq?.("track", "Lead");
}

export default function MetaPixel() {
    const pathname = usePathname();
    const first = useRef(true);

    // Next.js changes pages without a full reload, so send a PageView on every route change
    useEffect(() => {
        if (first.current) { first.current = false; return; } // the first PageView is sent by the base code
        window.fbq?.("track", "PageView");
    }, [pathname]);

    return (
        <>
            <Script id="meta-pixel" strategy="afterInteractive">
                {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${PIXEL_ID}');
fbq('track', 'PageView');`}
            </Script>
            <noscript>
                <img height="1" width="1" style={{ display: "none" }} alt=""
                     src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`} />
            </noscript>
        </>
    );
}