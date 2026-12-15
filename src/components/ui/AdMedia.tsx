"use client";

import { useEffect, useState } from "react";
import type { HomeAd } from "@/api/home";
import { useIsMobile } from "@/hooks/useIsMobile";

const SLIDE_MS = 4000; // time each image stays before fading to the next

type AdImage = { url: string; alt: string; width?: number; height?: number };

// Images for the current screen: 768px and below only mobile_files, above only media_files.
// Ads without *_files fall back to the single mobile_media / media image.
export function adImages(ad: HomeAd, isMobile: boolean): AdImage[] {
    const files = (isMobile ? ad.mobile_files : ad.media_files) ?? [];
    const images = files
        .filter((f) => f.kind === "image" && f.url)
        .map((f) => ({ url: f.url, alt: f.alt ?? "", width: f.width, height: f.height }));
    if (images.length) return images;
    const single = isMobile && ad.mobile_media?.url ? ad.mobile_media : ad.media;
    return single?.url ? [{ url: single.url, alt: "" }] : [];
}

// width/height from the API let the browser reserve the image's space before it downloads,
// so the slider measures the right height straight away (otherwise it collapses to 0 on first load)
function AdImg({ img, title, className }: { img: AdImage; title: string; className: string }) {
    return (
        <img
            src={img.url}
            className={className}
            alt={img.alt || title}
            {...(img.width && img.height ? { width: img.width, height: img.height } : {})}
        />
    );
}

type LinkProps = { target?: string; rel?: string };

// Several images: all sit in the same grid cell, only the active one is visible (CSS cross-fade).
// The browser sizes the box to the images itself, so nothing is measured in JavaScript.
function AdSlider({ ad, images, className, linkProps }: { ad: HomeAd; images: AdImage[]; className: string; linkProps: LinkProps }) {
    const [active, setActive] = useState(0);
    useEffect(() => {
        const timer = setInterval(() => setActive((i) => (i + 1) % images.length), SLIDE_MS);
        return () => clearInterval(timer);
    }, [images.length]);

    return (
        <div className={`${className} ad-slider`}>
            {images.map((img, i) => (
                <a
                    href={ad.url}
                    key={`${img.url}-${i}`}
                    className={`ad-slider__slide${i === active ? " is-active" : ""}`}
                    aria-hidden={i !== active}
                    tabIndex={i === active ? undefined : -1}
                    {...linkProps}
                >
                    <AdImg img={img} title={ad.title} className="img-fluid" />
                </a>
            ))}
        </div>
    );
}

// One advertisement: a linked banner image, or an auto-fading slider when the ad has several images.
// `className` is the banner class of the place it is used in (e.g. "advertising__banner").
export default function AdMedia({ ad, className }: { ad: HomeAd; className: string }) {
    const isMobile = useIsMobile();
    if (isMobile === null) return null; // screen size not known yet: load nothing rather than the wrong images

    const images = adImages(ad, isMobile);
    const linkProps: LinkProps = ad.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

    if (images.length > 1) {
        // key: start again from the first image when the screen crosses 768px and the image set changes
        return <AdSlider key={isMobile ? "m" : "d"} ad={ad} images={images} className={className} linkProps={linkProps} />;
    }

    return (
        <a className={className} href={ad.url} {...linkProps}>
            {images[0] && <AdImg img={images[0]} title={ad.title} className="img-fluid" />}
        </a>
    );
}
