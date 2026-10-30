import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import TeamSection from "@/components/about/TeamSection";
import MissionSection from "@/components/about/MissionSection";
import FamilyTrio from "@/components/about/FamilyTrio";
import StatsSection from "@/components/about/StatsSection";
import DiscoverGrid from "@/components/about/DiscoverGrid";
import JourneySection from "@/components/about/JourneySection";
import TrustSection from "@/components/about/TrustSection";
import CitySection from "@/components/about/CitySection";
import MomentsSection from "@/components/about/MomentsSection";
import JoinSection from "@/components/about/JoinSection";
import PartnerSection from "@/components/about/PartnerSection";

export default function AboutPage() {
    return (
        <>
            <SiteHeader />
            <main>
                <AboutHero />
                <OurStory />
                <TeamSection />
                <div className="emag-wave">
                    <MissionSection />
                </div>
                <FamilyTrio />
                <StatsSection />
                <DiscoverGrid />
                <div className="emag-wave">
                    <JourneySection />
                </div>
                <TrustSection />
                <CitySection />
                <MomentsSection />
                <JoinSection />
                <PartnerSection />
            </main>
            <SiteFooter />
        </>
    );
}