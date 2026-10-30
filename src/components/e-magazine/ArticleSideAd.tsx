"use client";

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

const logoUrl = (logo: HomeAd["logo"]) => (typeof logo === "string" ? logo : (logo?.url ?? null));

// Tall advertisement banner that sits next to the article (first ad from the home ads API)
export default function ArticleSideAd() {
    const { data: ads, error } = useApi(getHomeAds, "Article ad");
    const ad = error ? staticAd : ads?.[0];
    if (!ad) return null;
    const logo = logoUrl(ad.logo);
    const external = ad.url.startsWith("http");

    return (
        <aside className="emag-ad">
            <a
                className="emag-ad__banner"
                href={ad.url}
                style={ad.media?.url ? { backgroundImage: `url('${ad.media.url}')` } : undefined}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
                <span className="advertising__tag emag-ad__tag">Advertisement</span>
                {logo && <img className="advertising__logo" src={logo} alt={ad.title} />}
                <h2 className="emag-ad__title">{ad.title}</h2>
                {ad.subtitle && <p className="emag-ad__text">{ad.subtitle}</p>}
            </a>
        </aside>
    );
}