"use client";

import Link from "next/link";
import DoodleSection from "@/components/ui/DoodleSection";
import Skeleton from "@/components/ui/Skeleton";
import { emagazineHero as staticHero } from "@/data/eMagazine";
import { getEmagazineCategoryPage } from "@/api/emagazine";
import { useApi } from "@/hooks/useApi";
import { formatArticleDate } from "@/lib/magazine";

// "Raising Bilingual Kids in a Multicultural City" -> line + highlighted last two words
function splitTitle(title: string) {
    const words = title.trim().split(/\s+/);
    if (words.length < 3) return { title, highlight: "" };
    return { title: words.slice(0, -2).join(" "), highlight: words.slice(-2).join(" ") };
}

// Hero of the E-Magazine page: the "featured" article of the API (static design on failure)
export default function MagazineHero() {
    const { data, loading, error } = useApi(getEmagazineCategoryPage, "E-Magazine hero");
    const featured = data?.featured;

    const hero =
        error || !featured
            ? staticHero
            : {
                  img: featured.cover_image?.url ?? staticHero.img,
                  eyebrow: `E-Magazine${featured.categories[0] ? ` . ${featured.categories[0].name}` : ""}`,
                  ...splitTitle(featured.title),
                  text: featured.summary ?? "",
                  author: featured.author?.name ?? "MPT",
                  avatar: featured.author?.photo ?? staticHero.avatar,
                  date: formatArticleDate(featured.published_at ?? featured.updated_at),
                  href: `/e-magazine/detail?slug=${encodeURIComponent(featured.slug)}`,
              };

    return (
        <DoodleSection className="emag-hero">
            <div className="emag-hero__media">{loading ? <Skeleton height="100%" radius="0" /> : <img src={hero.img} alt="" />}</div>
            <img className="doodle emag-hero__doodle emag-hero__doodle--jellyfish" src="/assets/images/jellyfish.svg" alt="" />

            <div className="container">
                <div className="row">
                    <div className="col-lg-6 offset-lg-6">
                        {loading ? (
                            <div className="emag-hero__body sk" aria-busy="true" aria-label="Loading featured article">
                                <Skeleton width="45%" height="1rem" />
                                <Skeleton width="90%" height="3.5rem" className="mt-3" />
                                <Skeleton width="70%" height="3.5rem" className="mt-2" />
                                <Skeleton height="1rem" className="mt-4" />
                                <Skeleton width="80%" height="1rem" className="mt-2" />
                                <Skeleton width="12rem" height="3rem" radius="1rem" className="mt-4" />
                            </div>
                        ) : (
                            <div className="emag-hero__body">
                                <span className="emag-hero__eyebrow">{hero.eyebrow}</span>
                                <h1 className="emag-hero__title">
                                    <span className="emag-hero__line text-truncate">{hero.title}</span>
                                    <span className="emag-hero__highlight">{hero.highlight}</span>
                                </h1>
                                <p className="emag-hero__text text-truncate-l2">{hero.text}</p>
                                <div className="emag-hero__author">
                                    <span className="pebble-img pebble-img--pink emag-hero__avatar">
                                        <img src={hero.avatar} alt="" />
                                    </span>
                                    <strong>By {hero.author}</strong>
                                    <span className="emag-hero__date">{hero.date}</span>
                                </div>
                                <Link className="btn btn-primary" href={hero.href}>Read story</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DoodleSection>
    );
}
