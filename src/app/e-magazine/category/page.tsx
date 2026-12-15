import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import CategoryHeading from "@/components/e-magazine/CategoryHeading";
import ArticleListing from "@/components/e-magazine/ArticleListing";
import Advertising from "@/components/home/Advertising";
import Podcasts from "@/components/home/Podcasts";

const SHOW_PODCASTS = false; // "Featured & Live Podcasts" section

export default function EMagazineCategoryPage() {
    return (
        <>
            <SiteHeader />
            <main>
                <CategoryHeading />
                <Advertising />
                <ArticleListing />
                {/* "Featured & Live Podcasts" – hidden for now, kept for later: set to true to show it */}
                {SHOW_PODCASTS && (
                    <div className="wave top">
                        <Podcasts />
                    </div>
                )}
            </main>
            <SiteFooter />
        </>
    );
}