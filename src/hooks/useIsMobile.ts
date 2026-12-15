"use client";

import { useEffect, useState } from "react";

// true at `maxWidth` (default 768px) and below, false above.
// null until the screen size is known (first render), so callers can wait instead of
// loading desktop images on a phone (or the other way round).
export function useIsMobile(maxWidth = 768) {
    const [mobile, setMobile] = useState<boolean | null>(null);
    useEffect(() => {
        const query = window.matchMedia(`(max-width: ${maxWidth}px)`);
        const update = () => setMobile(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, [maxWidth]);
    return mobile;
}
