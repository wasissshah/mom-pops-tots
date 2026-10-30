"use client";

import { useCallback } from "react";
import Link from "next/link";
import AuthorProfile from "@/components/e-magazine/AuthorProfile";
import AuthorArticles from "@/components/e-magazine/AuthorArticles";
import NewsletterBand from "@/components/e-magazine/NewsletterBand";
import Skeleton from "@/components/ui/Skeleton";
import { author as staticAuthor } from "@/data/eMagazineAuthor";
import { getAuthor } from "@/api/author";
import { useApi } from "@/hooks/useApi";

// /e-magazine/author?id=<author id>&article=<article slug>
// Loads the author through getAuthor() (src/api/author.ts). Without those params the static design page is shown.
export default function AuthorView({ id, article }: { id?: number; article?: string }) {
    const fetchAuthor = useCallback(() => (id && article ? getAuthor(id, article) : Promise.resolve(null)), [id, article]);
    const { data: author, loading, error } = useApi(fetchAuthor, `Author ${id ?? "-"}`);

    if (loading) {
        return (
            <section className="emag-author" aria-busy="true" aria-label="Loading author">
                <div className="container">
                    <Skeleton width="60%" height="1rem" className="mb-4" />
                    <div className="row g-4">
                        <div className="col-lg-4"><Skeleton height="22rem" radius="3rem" /></div>
                        <div className="col-lg-8">
                            <Skeleton width="30%" height="1.5rem" />
                            <Skeleton width="55%" height="3.5rem" className="mt-3" />
                            {[0, 1, 2, 3].map((i) => <Skeleton key={i} height="1rem" className="mt-3" width={i === 3 ? "60%" : "100%"} />)}
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // no params = static design page
    if (!id || !article) {
        return (
            <>
                <AuthorProfile />
                <AuthorArticles />
                <NewsletterBand title={`Never miss a story from ${staticAuthor.name.split(" ")[0]}`} />
            </>
        );
    }

    if (error || !author) {
        return (
            <section className="emag-author">
                <div className="container text-center">
                    <h2 className="section-title section-title--center">Author not found</h2>
                    <p className="mb-4">We couldn&apos;t load this author. The link may be wrong.</p>
                    <Link className="btn btn-primary" href="/e-magazine">Back to E-Magazine</Link>
                </div>
            </section>
        );
    }

    return (
        <>
            <AuthorProfile author={author} />
            <AuthorArticles authorId={author.id} authorName={author.name} />
            <NewsletterBand title={`Never miss a story from ${author.name.split(" ")[0]}`} />
        </>
    );
}
