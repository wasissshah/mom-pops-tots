"use client";

import { Fragment } from "react";
import CategorySlider from "@/components/e-magazine/CategorySlider";
import Recommendations from "@/components/home/Recommendations";
import Skeleton from "@/components/ui/Skeleton";
import type { Tone } from "@/data/eMagazine";
import {
    educationArticles,
    familyLifeArticles,
    healthArticles,
    kidsArticles,
    parentingArticles,
    pregnancyArticles,
} from "@/data/eMagazine";
import { getEmagazineCategoryPage } from "@/api/emagazine";
import { useApi } from "@/hooks/useApi";
import { toArticle } from "@/lib/magazine";

const TONES: Tone[] = ["yellow", "green", "pink"];

// doodle of each row, in order (the design alternates right / left); width in px, every doodle is a different size
const DOODLES = [
    { src: "/assets/images/parent.svg", side: "right", width: 146 },
    { src: "/assets/images/sun2.svg", side: "left", width: 125 },
    { src: "/assets/images/abc.svg", side: "right", width: 185 },
    { src: "/assets/images/123.svg", side: "left", width: 183 },
    { src: "/assets/images/doctor.svg", side: "right", width: 120 },
    { src: "/assets/images/hand.svg", side: "left", width: 162 },
] as const;

const staticRows = [
    { title: "Parenting", slug: "parenting", items: parentingArticles },
    { title: "Pregnancy & Baby", slug: "pregnancy-baby", items: pregnancyArticles },
    { title: "Kids", slug: "kids", items: kidsArticles },
    { title: "Education", slug: "education", items: educationArticles },
    { title: "Health & Wellness", slug: "health-wellness", items: healthArticles },
    { title: "Family Life", slug: "family-life", items: familyLifeArticles },
];

// "Our Recommendations" (reviews) band – hidden for now, kept for later: set to true to show it
const SHOW_RECOMMENDATIONS = false;

// One slider per category of the API. The Recommendations band sits after the second row.
export default function CategorySliders() {
    const { data, loading, error } = useApi(getEmagazineCategoryPage, "E-Magazine category sliders");

    const apiRows = (data?.categories ?? [])
        .filter((c) => c.articles.length > 0)
        .map((c) => ({ title: c.name, slug: c.slug, items: c.articles.map((a, i) => toArticle(a, c.name, TONES[i % TONES.length])) }));
    const rows = error || (!loading && !apiRows.length) ? staticRows : apiRows;

    if (loading) {
        return (
            <section className="emag-section" aria-busy="true" aria-label="Loading categories">
                <div className="container">
                    <Skeleton width="14rem" height="2.5rem" className="mx-auto" />
                    <div className="row g-4 mt-3">
                        {[0, 1, 2, 3].map((i) => (
                            <div className={i > 0 ? "d-none d-md-block col-md-6 col-xl-3" : "col-md-6 col-xl-3"} key={i}>
                                <Skeleton height="16rem" radius="2rem" />
                                <Skeleton width="90%" height="1.3rem" className="mt-3" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <>
            {rows.map((row, i) => (
                <Fragment key={row.title}>
                    <CategorySlider title={row.title} slug={row.slug} items={row.items} doodle={DOODLES[i % DOODLES.length]} />
                    {SHOW_RECOMMENDATIONS && i === 1 && (
                        <div className="wave top bottom">
                            <Recommendations />
                        </div>
                    )}
                </Fragment>
            ))}
            {SHOW_RECOMMENDATIONS && rows.length < 2 && (
                <div className="emag-wave">
                    <Recommendations />
                </div>
            )}
        </>
    );
}
