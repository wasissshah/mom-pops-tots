"use client";

import Link from "next/link";
import type { Settings } from "react-slick";
import CardsCarousel from "@/components/ui/CardsCarousel";
import DoodleSection from "@/components/ui/DoodleSection";
import Skeleton from "@/components/ui/Skeleton";
import { moreFromMagazine as staticItems } from "@/data/eMagazine";
import type { MiniArticle, Tone } from "@/data/eMagazine";
import { getEmagazineCategoryPage } from "@/api/emagazine";
import { useApi } from "@/hooks/useApi";
import { formatArticleDate } from "@/lib/magazine";

const tagTone = { yellow: "", green: " tag--green", pink: " tag--pink" } as const;
const TONES: Tone[] = ["yellow", "green", "pink"];

const settings: Settings = {
    slidesToShow: 4,
    infinite: false,
    responsive: [
        { breakpoint: 1400, settings: { slidesToShow: 3, slidesToScroll: 1 } },
        { breakpoint: 992, settings: { slidesToShow: 2, slidesToScroll: 1 } },
        { breakpoint: 767, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
};

// "Explore more from the magazine" slider = `slider` of the category page API (static design on failure)
export default function MoreFromMagazine() {
    const { data, loading, error } = useApi(getEmagazineCategoryPage, "E-Magazine slider");
    const apiItems: MiniArticle[] = (data?.slider ?? []).map((a, i) => ({
        img: a.cover_image?.url ?? "/assets/images/hero1.jpg",
        tag: a.categories[0]?.name ?? "News",
        tone: TONES[i % TONES.length],
        title: a.title,
        date: formatArticleDate(a.published_at ?? a.updated_at),
        href: `/e-magazine/detail?slug=${encodeURIComponent(a.slug)}`,
    }));
    const items = error || (!loading && !apiItems.length) ? staticItems : apiItems;

    return (
        <DoodleSection className="emag-mini">
            <img className="doodle emag-mini__doodle emag-mini__doodle--paper" src="/assets/images/paper-pink.svg" alt="" />

            <div className="container">
                <p className="emag-mini__eyebrow">Explore more from the magazine</p>

                {loading ? (
                    <div className="row g-4" aria-busy="true" aria-label="Loading articles">
                        {[0, 1, 2, 3].map((i) => (
                            <div className={i > 0 ? "d-none d-md-block col-md-6 col-xl-3" : "col-md-6 col-xl-3"} key={i}>
                                <Skeleton height="8rem" radius="1.5rem" />
                            </div>
                        ))}
                    </div>
                ) : (
                    <CardsCarousel
                        settings={settings}
                        slideCount={items.length}
                        sliderClassName="emag-mini__slider mb-5"
                        dotsClassName="emag-mini__dots"
                        prevClassName="emag-mini__prev"
                        nextClassName="emag-mini__next"
                    >
                        {items.map((item, i) => (
                            <div className="emag-mini__slide" key={i}>
                                <Link className="mini-card" href={item.href ?? "/e-magazine/detail"}>
                                    <span className={`pebble-img pebble-img--${item.tone} mini-card__img`}>
                                        <img src={item.img} alt="" />
                                    </span>
                                    <span className="mini-card__body">
                                        <span className={`tag${tagTone[item.tone]}`}>{item.tag}</span>
                                        <h3 className="mini-card__title text-truncate-l2">{item.title}</h3>
                                        <span className="mini-card__date">{item.date}</span>
                                    </span>
                                </Link>
                            </div>
                        ))}
                    </CardsCarousel>
                )}

                <div className="text-center mt-3 mt-md-4">
                    <Link className="btn btn-primary btn-primary--green" href="/e-magazine/category">View more</Link>
                </div>
            </div>
        </DoodleSection>
    );
}
