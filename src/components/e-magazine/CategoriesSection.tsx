"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import DoodleSection from "@/components/ui/DoodleSection";
import Skeleton from "@/components/ui/Skeleton";
import ArticleCard from "@/components/e-magazine/ArticleCard";
import { categoryArticles, categoryFilters } from "@/data/eMagazine";
import type { Tone } from "@/data/eMagazine";
import { getEmagazineCategoryPage, getMagazines } from "@/api/emagazine";
import { useApi } from "@/hooks/useApi";
import { toArticle } from "@/lib/magazine";

const PER_PAGE = 12;
const TONES: Tone[] = ["yellow", "green", "pink"];

// "Explore categories": tabs = categories of the API, cards = GET /api/v1/magazines?category=<slug>
export default function CategoriesSection() {
    const [active, setActive] = useState<string | null>(null); // category slug, null = all
    const tabsApi = useApi(getEmagazineCategoryPage, "E-Magazine categories");
    const fetchArticles = useCallback(() => getMagazines({ category: active ?? undefined, per_page: PER_PAGE }), [active]);
    const list = useApi(fetchArticles, `E-Magazine articles ${active ?? "all"}`);

    const categories = (tabsApi.data?.categories ?? []).filter((c) => c.article_count > 0);
    const useStatic = !!tabsApi.error || !!list.error;
    const filters = useStatic
        ? categoryFilters
        : [{ label: "All", value: null as string | null }, ...categories.map((c) => ({ label: c.name, value: c.slug as string | null }))];

    const activeName = categories.find((c) => c.slug === active)?.name;
    const articles = useStatic
        ? categoryArticles.filter((a) => !active || a.category === active).slice(0, PER_PAGE)
        : (list.data ?? []).map((a, i) => toArticle(a, activeName ?? a.categories[0]?.name ?? "News", TONES[i % TONES.length]));
    const loading = !useStatic && (tabsApi.loading || list.loading);

    return (
        <DoodleSection className="emag-section emag-categories">
            <img className="doodle emag-section__doodle emag-section__doodle--right" src="/assets/images/book2.svg" alt="" />
            <div className="container">
                <div className="text-center">
                    <span className="section-eyebrow d-block">Explore</span>
                    <h2 className="section-title section-title--center text-uppercase">Categories</h2>
                    <div className="emag-filters">
                        {tabsApi.loading && !useStatic
                            ? [0, 1, 2, 3, 4, 5, 6].map((i) => <Skeleton key={i} width="9rem" height="3rem" radius="1rem" />)
                            : filters.map((filter) => (
                                  <button
                                      key={filter.label}
                                      type="button"
                                      className={`btn emag-filter ${active === filter.value ? "btn-primary btn-primary-md" : "btn-brand-outline"}`}
                                      onClick={() => setActive(filter.value)}
                                  >
                                      {filter.label}
                                  </button>
                              ))}
                    </div>
                </div>

                {loading ? (
                    <div className="row g-4 g-xxl-5" aria-busy="true" aria-label="Loading articles">
                        {[0, 1, 2, 3].map((i) => (
                            <div className="col-sm-6 col-xl-3" key={i}>
                                <Skeleton height="16rem" radius="2rem" />
                                <Skeleton width="60%" height="0.9rem" className="mt-3" />
                                <Skeleton width="90%" height="1.3rem" className="mt-2" />
                                <Skeleton height="0.9rem" className="mt-3" />
                            </div>
                        ))}
                    </div>
                ) : articles.length ? (
                    <div className="row g-4 g-xxl-5">
                        {articles.map((article, i) => (
                            <div className="col-sm-6 col-xl-3" key={`${article.href ?? article.category}-${i}`}>
                                <ArticleCard article={article} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center py-5">No articles in this category yet.</p>
                )}

                <div className="text-center mt-4 mt-md-5">
                    <Link className="btn btn-primary btn-primary--green" href="/e-magazine/category">View more</Link>
                </div>
            </div>
        </DoodleSection>
    );
}
