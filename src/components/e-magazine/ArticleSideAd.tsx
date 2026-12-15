"use client";

import AdMedia from "@/components/ui/AdMedia";
import { getHomeAds, type HomeAd } from "@/api/home";
import { useApi } from "@/hooks/useApi";

// shown only when the API request fails (the error is logged by useApi)
const staticAd: HomeAd = {
    id: 0,
    title: "Avail Summer Discounts",
    subtitle: "20% Off on all items",
    url: "#",
    order: 0,
    logo: "/assets/images/ad-logo.png",
    media: null,
};

const firstAd = (ads?: HomeAd[] | null) => [...(ads ?? [])].sort((a, b) => a.order - b.order)[0];

// Tall advertisement banner that sits next to the article.
// Article pages pass the `ads` from GET /api/v1/magazines/{slug}; the static design page (no ads prop)
// falls back to the home ads API.
export default function ArticleSideAd({ ads }: { ads?: HomeAd[] }) {
    if (ads) return <AdBanner ad={firstAd(ads)} />;
    return <HomeAdFallback />;
}

function HomeAdFallback() {
    const { data: ads, error } = useApi(getHomeAds, "Article ad");
    return <AdBanner ad={error ? staticAd : firstAd(ads)} />;
}

function AdBanner({ ad }: { ad?: HomeAd }) {
    if (!ad) return null;
    // media_files (desktop) / mobile_files (767px and below); several images play as a slider
    return (
        <aside className="emag-ad d-inline-block">
            <AdMedia ad={ad} className="emag-ad__banner" />
        </aside>
    );
}
