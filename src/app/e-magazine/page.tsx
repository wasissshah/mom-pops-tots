import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import MagazineHero from "@/components/e-magazine/MagazineHero";
import MoreFromMagazine from "@/components/e-magazine/MoreFromMagazine";
import CategoriesSection from "@/components/e-magazine/CategoriesSection";
import CategorySliders from "@/components/e-magazine/CategorySliders";
import Podcasts from "@/components/home/Podcasts";

export default function EMagazinePage() {
    return (
        <>
            <SiteHeader />
            <main>
                <MagazineHero />
                <MoreFromMagazine />
                <CategoriesSection />
                <CategorySliders />
                <div className="wave top">
                    <Podcasts />
                </div>
            </main>
            <SiteFooter />
        </>
    );
}
