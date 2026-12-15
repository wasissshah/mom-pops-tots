import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ContactHero from "@/components/contact/ContactHero";
import ContactSections from "@/components/contact/ContactSections";
import BrandsCarousel from "@/components/contact/BrandsCarousel";
import QuickHelp from "@/components/contact/QuickHelp";
import SocialFeed from "@/components/home/SocialFeed";
import NewsletterBand from "@/components/e-magazine/NewsletterBand";

export default function ContactPage() {
    return (
        <>
            <SiteHeader />
            <main>
                <ContactHero />
                <ContactSections />
                <BrandsCarousel />
                <QuickHelp />
                <SocialFeed />
                <NewsletterBand title="Stay in the MPT Loop" />
            </main>
            <SiteFooter />
        </>
    );
}