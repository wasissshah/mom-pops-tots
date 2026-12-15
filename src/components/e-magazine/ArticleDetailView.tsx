"use client";

import { useCallback, useEffect } from "react";
import Link from "next/link";
import ArticleBody from "@/components/e-magazine/ArticleBody";
import NewsletterBand from "@/components/e-magazine/NewsletterBand";
import CategorySlider from "@/components/e-magazine/CategorySlider";
import ArticleSkeleton from "@/components/skeletons/ArticleSkeleton";
import Offers from "@/components/home/Offers";
import type { Tone } from "@/data/eMagazine";
import { articleDetail, relatedArticles } from "@/data/eMagazineDetail";
import { toArticle } from "@/lib/magazine";
import { countArticleView, getMagazineArticle } from "@/api/emagazine";
import { useApi } from "@/hooks/useApi";

const TONES: Tone[] = ["yellow", "green", "pink"];

// "Family Savings & Exclusive Perks" offers slider – hidden for now, set to true to show it again
const SHOW_OFFERS = false;

// Loads GET /api/v1/magazines/{slug} and fills the whole article page.
// Without a slug in the URL the static design page is shown.
export default function ArticleDetailView({ slug }: { slug?: string }) {
    const fetchArticle = useCallback(() => {
        if (!slug) return Promise.resolve(null);
        return getMagazineArticle(slug);
    }, [slug]);
    const { data, loading, error } = useApi(fetchArticle, `Article ${slug ?? "-"}`);

    // count one read once the article has loaded (failures only go to the console)
    const loaded = !!data;
    useEffect(() => {
        if (slug && loaded) countArticleView(slug).catch((e) => console.log("[API] Article view failed:", e));
    }, [slug, loaded]);

    if (loading) return <ArticleSkeleton />;

    if (!slug) {
        return (
            <>
                <ArticleBody />
                <NewsletterBand />
                <CategorySlider title="More From Family Life" eyebrow="Keep reading" items={relatedArticles} doodle={{ src: "/assets/images/book2.svg", side: "right" }} />
                {SHOW_OFFERS && <Offers showMore={false} />}
            </>
        );
    }

    if (error || !data) {
        return (
            <section className="emag-article">
                <div className="container text-center">
                    <h2 className="section-title section-title--center">Article not found</h2>
                    <p className="mb-4">We couldn&apos;t load this article. It may have been removed or the link is wrong.</p>
                    <Link className="btn btn-primary" href="/e-magazine">Back to E-Magazine</Link>
                </div>
            </section>
        );
    }

    const { article, related, ads } = data;
    const category = article.categories[0]?.name;

    return (
        <>
            <div className="py-4"></div>
            <ArticleBody article={article} ads={ads} eyebrow={`E-Magazine${category ? ` . ${category}` : ""}`} />
            <NewsletterBand />
            {related.length > 0 && (
                <CategorySlider
                    title={category ? `More From ${category}` : "More From the Magazine"}
                    eyebrow="Keep reading"
                    items={related.map((a, i) => toArticle(a, a.categories[0]?.name ?? "News", TONES[i % TONES.length]))}
                    doodle={{ src: "/assets/images/book2.svg", side: "right" }}
                />
            )}
            {SHOW_OFFERS && <Offers showMore={false} />}
        </>
    );
}
