import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import CategoryHeading from "@/components/e-magazine/CategoryHeading";
import ArticleListing from "@/components/e-magazine/ArticleListing";
import Advertising from "@/components/home/Advertising";
import Podcasts from "@/components/home/Podcasts";

export default function EMagazineCategoryPage() {
    return (
        <>
            <SiteHeader />
            <main>
                <CategoryHeading />
                <Advertising />
                <ArticleListing />
                <div className="wave top">
                    <Podcasts />
                </div>
            </main>
            <SiteFooter />
        </>
    );
}