"use client";

import { useCallback, useState } from "react";
import DoodleSection from "@/components/ui/DoodleSection";
import Skeleton from "@/components/ui/Skeleton";
import ArticleCard from "@/components/e-magazine/ArticleCard";
import { author as staticAuthor, authorArticles, authorFilters, AUTHOR_PAGE_SIZE } from "@/data/eMagazineAuthor";
import type { Article, Tone } from "@/data/eMagazine";
import { getAuthorArticles } from "@/api/author";
import { useApi } from "@/hooks/useApi";
import { toArticle } from "@/lib/magazine";

const TONES: Tone[] = ["yellow", "green", "pink"];

// Articles of one author. With an `authorId` they come from the API, otherwise the static design is shown.
export default function AuthorArticles({ authorId, authorName }: { authorId?: number; authorName?: string }) {
    const [active, setActive] = useState<string | null>(null); // category slug (API) / name (static), null = all
    const [visible, setVisible] = useState(AUTHOR_PAGE_SIZE);

    const fetchArticles = useCallback(() => (authorId ? getAuthorArticles(authorId) : Promise.resolve(null)), [authorId]);
    const { data, loading, error } = useApi(fetchArticles, `Author ${authorId ?? "-"} articles`);

    const useApiData = !!authorId && !error;
    const apiRows = (data ?? []).map((a, i) => ({
        article: toArticle(a, a.categories[0]?.name ?? "News", TONES[i % TONES.length]),
        slugs: a.categories.map((c) => c.slug),
    }));

    // tabs: only the categories this author writes in
    const filters = useApiData
        ? [
              { label: "All", value: null as string | null },
              ...[...new Map((data ?? []).flatMap((a) => a.categories).map((c) => [c.slug, c])).values()].map((c) => ({ label: c.name, value: c.slug as string | null })),
          ]
        : authorFilters;

    const filtered: Article[] = useApiData
        ? apiRows.filter((r) => !active || r.slugs.includes(active)).map((r) => r.article)
        : authorArticles.filter((a) => !active || a.category === active);
    const shown = filtered.slice(0, visible);
    const firstName = (authorName ?? staticAuthor.name).split(" ")[0];

    return (
        <DoodleSection className="emag-section emag-author-articles">
            <img className="doodle emag-section__doodle emag-section__doodle--right" src="/assets/images/book2.svg" alt="" />
            <div className="container">
                <div className="text-center">
                    <span className="section-eyebrow d-block">Keep reading</span>
                    <h2 className="section-title section-title--center">Articles from {firstName}</h2>
                    <div className="emag-filters">
                        {loading && useApiData
                            ? [0, 1, 2, 3].map((i) => <Skeleton key={i} width="9rem" height="3rem" radius="1rem" />)
                            : filters.map((filter) => (
                                  <button
                                      key={filter.label}
                                      type="button"
                                      className={`btn emag-filter ${active === filter.value ? "btn-primary btn-primary-md" : "btn-brand-outline"}`}
                                      onClick={() => {
                                          setActive(filter.value);
                                          setVisible(AUTHOR_PAGE_SIZE);
                                      }}
                                  >
                                      {filter.label}
                                  </button>
                              ))}
                    </div>
                </div>

                {loading && useApiData ? (
                    <div className="row g-4 g-xxl-5" aria-busy="true" aria-label="Loading articles">
                        {[0, 1, 2, 3].map((i) => (
                            <div className="col-sm-6 col-xl-3" key={i}>
                                <Skeleton height="16rem" radius="2rem" />
                                <Skeleton width="60%" height="0.9rem" className="mt-3" />
                                <Skeleton width="90%" height="1.3rem" className="mt-2" />
                            </div>
                        ))}
                    </div>
                ) : shown.length ? (
                    <div className="row g-4 g-xxl-5">
                        {shown.map((article, i) => (
                            <div className="col-sm-6 col-xl-3" key={`${article.href ?? article.category}-${i}`}>
                                <ArticleCard article={article} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center">No articles found.</p>
                )}

                {visible < filtered.length && (
                    <div className="text-center mt-4 mt-md-5">
                        <button type="button" className="btn btn-primary btn-primary--green" onClick={() => setVisible((v) => v + AUTHOR_PAGE_SIZE)}>
                            Load more
                        </button>
                    </div>
                )}
            </div>
        </DoodleSection>
    );
}
