import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import MagazineHero from "@/components/e-magazine/MagazineHero";
import MoreFromMagazine from "@/components/e-magazine/MoreFromMagazine";
import CategoriesSection from "@/components/e-magazine/CategoriesSection";
import CategorySliders from "@/components/e-magazine/CategorySliders";
import Podcasts from "@/components/home/Podcasts";

const SHOW_PODCASTS = false; // "Featured & Live Podcasts" section

export default function EMagazinePage() {
    return (
        <>
            <SiteHeader />
            <main>
                <MagazineHero />
                <MoreFromMagazine />
                <CategoriesSection />
                <CategorySliders />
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
