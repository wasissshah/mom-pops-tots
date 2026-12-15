import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import AuthorView from "@/components/e-magazine/AuthorView";
import Podcasts from "@/components/home/Podcasts";

// /e-magazine/author?id=9&article=third-trimester-in-the-gulf-heat-a-practical-checklist
export default async function EMagazineAuthorPage({ searchParams }: { searchParams: Promise<{ id?: string; article?: string }> }) {
    const { id, article } = await searchParams;

    return (
        <>
            <SiteHeader />
            <main>
                <AuthorView id={Number(id) || undefined} article={article} />
                {/*<div className="wave top">*/}
                {/*    <Podcasts />*/}
                {/*</div>*/}
            </main>
            <SiteFooter />
        </>
    );
}
