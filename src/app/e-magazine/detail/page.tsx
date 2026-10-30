import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ArticleDetailView from "@/components/e-magazine/ArticleDetailView";

// /e-magazine/detail?slug=the-first-six-weeks-of-sleep
export default async function EMagazineDetailPage({ searchParams }: { searchParams: Promise<{ slug?: string }> }) {
    const { slug } = await searchParams;

    return (
        <>
            <SiteHeader />
            <main>
                <ArticleDetailView slug={slug} />
            </main>
            <SiteFooter />
        </>
    );
}
