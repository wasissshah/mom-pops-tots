import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import FeaturedBanner from "@/components/event/FeaturedBanner";
import FeaturedEvents from "@/components/event/FeaturedEvents";
import EventCalendar from "@/components/event/EventCalendar";
import RecentEvents from "@/components/event/RecentEvents";
import TribeSection from "@/components/event/TribeSection";
import ActivitiesSection from "@/components/event/ActivitiesSection";
import WhyEvents from "@/components/event/WhyEvents";
import CtaBanners from "@/components/event/CtaBanners";
import Advertising from "@/components/home/Advertising";
import { activityTribeItems, cityEventItems } from "@/data/home";

const SHOW_CITY_EVENTS = false; // "What's Happening In Your City" section
const SHOW_FAMILY_ACTIVITIES = false; // "Family Activities" section

export default function EventPage() {
    return (
        <>
            <SiteHeader />
            <main>
                <FeaturedBanner />
                <FeaturedEvents />
                <EventCalendar />
                <RecentEvents />
                {/* "What's Happening In Your City" – hidden for now, kept for later: set to true to show it */}
                {SHOW_CITY_EVENTS && (
                    <TribeSection
                        eyebrow="This Week"
                        title="What's Happening In Your City"
                        items={cityEventItems}
                        variant="s2"
                        filterPlaceholder="Explore Your City"
                        showMeta
                        cta={{ label: "View More" }}
                    />
                )}
                <WhyEvents />
                {/* "Family Activities" – hidden for now, kept for later: set to true to show it */}
                {SHOW_FAMILY_ACTIVITIES && (
                    <ActivitiesSection
                        eyebrow="Explore More"
                        title="Family Activities"
                        items={activityTribeItems}
                        variant="s2"
                        cta={{ label: "VIEW MORE OFFERS" }}
                    />
                )}
                <CtaBanners />
                <Advertising />
            </main>
            <SiteFooter />
        </>
    );
}