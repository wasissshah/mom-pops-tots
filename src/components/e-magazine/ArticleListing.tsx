"use client";

import { useState } from "react";
import ArticleCard from "@/components/e-magazine/ArticleCard";
import Skeleton from "@/components/ui/Skeleton";
import { allArticles, articleFilters, PAGE_SIZE } from "@/data/eMagazineCategory";
import type { Article, Tone } from "@/data/eMagazine";
import { getEmagazineCategoryPage } from "@/api/emagazine";
import { toArticle } from "@/lib/magazine";
import { useApi } from "@/hooks/useApi";

const TONES: Tone[] = ["yellow", "green", "pink"];
export default function ArticleListing() {
    const { data, loading } = useApi(getEmagazineCategoryPage, "E-Magazine articles");
    const [active, setActive] = useState<string | null>(null); // category slug, null = all
    const [query, setQuery] = useState("");
    const [visible, setVisible] = useState(PAGE_SIZE);

    const categories = (data?.categories ?? []).filter((c) => c.articles.length > 0);
    const hasApi = categories.length > 0;

    // tabs: "All" + every category from the API (static design when the API fails)
    const filters = hasApi
        ? [{ label: "All", value: null as string | null }, ...categories.map((c) => ({ label: c.name, value: c.slug as string | null }))]
        : articleFilters;

    // every article once (an article can sit in several categories), in category order
    type Row = { article: Article; slugs: string[]; search: string };
    const rows: Row[] = [];
    if (hasApi) {
        const byId = new Map<number, Row>();
        categories.forEach((c, ci) =>
            c.articles.forEach((a) => {
                const row = byId.get(a.id);
                if (row) return void row.slugs.push(c.slug);
                const created = { article: toArticle(a, c.name, TONES[ci % TONES.length]), slugs: [c.slug], search: `${a.tags.join(" ")} ${a.author?.name ?? ""}` };
                byId.set(a.id, created);
                rows.push(created);
            }),
        );
    } else {
        allArticles.forEach((article) => rows.push({ article, slugs: [], search: "" }));
    }

    const q = query.trim().toLowerCase();
    const filtered = rows
        .filter(({ article, slugs, search }) => {
            const inTab = !active || (hasApi ? slugs.includes(active) : article.category === active);
            return inTab && (!q || `${article.title} ${article.text} ${search}`.toLowerCase().includes(q));
        })
        .map((r) => r.article);
    const shown = filtered.slice(0, visible);

    return (
        <section className="emag-listing">
            <div className="container">
                <div className="emag-listing__bar">
                    <div className="emag-filters emag-filters--left">
                        {loading ? (
                            [0, 1, 2, 3, 4, 5, 6].map((i) => <Skeleton key={i} width="9rem" height="3rem" radius="1rem" />)
                        ) : (
                            filters.map((filter) => (
                                <button
                                    key={filter.label}
                                    type="button"
                                    className={`btn emag-filter ${active === filter.value ? "btn-primary btn-primary-md" : "btn-brand-outline"}`}
                                    onClick={() => {
                                        setActive(filter.value);
                                        setVisible(PAGE_SIZE);
                                    }}
                                >
                                    {filter.label}
                                </button>
                            ))
                        )}
                    </div>
                    <label className="emag-search">
                        <input
                            type="search"
                            placeholder="Search articles..."
                            value={query}
                            onChange={(e) => {
                                setQuery(e.target.value);
                                setVisible(PAGE_SIZE);
                            }}
                        />
                    </label>
                </div>

                {loading ? (
                    <div className="row g-4 g-xxl-5" aria-busy="true" aria-label="Loading articles">
                        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                            <div className="col-sm-6 col-xl-3" key={i}>
                                <Skeleton height="16rem" radius="2rem" />
                                <Skeleton width="60%" height="0.9rem" className="mt-3" />
                                <Skeleton width="90%" height="1.3rem" className="mt-2" />
                                <Skeleton height="0.9rem" className="mt-3" />
                            </div>
                        ))}
                    </div>
                ) : shown.length ? (
                    <div className="row g-4 g-xxl-5">
                        {shown.map((article, i) => (
                            <div className="col-sm-6 col-xl-3" key={`${article.href ?? article.category}-${i}`}>
                                <ArticleCard article={{ ...article, tone: TONES[i % TONES.length] }} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center emag-listing__empty">No articles found.</p>
                )}

                {!loading && visible < filtered.length && (
                    <div className="text-center mt-4 mt-md-5">
                        <button type="button" className="btn btn-primary btn-primary--green" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                            Load more
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
