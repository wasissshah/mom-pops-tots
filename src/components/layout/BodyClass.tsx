"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Puts a page class on <body> from the URL, and swaps it on every page change:
//   /                  -> page-home
//   /event             -> page-event
//   /event-detail      -> page-event-detail
//   /e-magazine        -> page-e-magazine
//   /e-magazine/detail -> page-e-magazine-detail   (same for /category, /author)
//   /about, /contact   -> page-about, page-contact
export function pageClass(pathname: string) {
    const slug = pathname.replace(/^\/+|\/+$/g, "").replace(/\//g, "-");
    return `page-${slug || "home"}`;
}

export default function BodyClass() {
    const pathname = usePathname() ?? "/";

    useEffect(() => {
        const cls = pageClass(pathname);
        document.body.classList.add(cls);
        return () => document.body.classList.remove(cls);
    }, [pathname]);

    return null;
}
