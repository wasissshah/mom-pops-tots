import DoodleSection from "@/components/ui/DoodleSection";
import { partner } from "@/data/about";

export default function PartnerSection() {
    return (
        <DoodleSection className="about-partner">
            <img className="doodle about-partner__doodle" src="/assets/images/book.svg" alt="" />
            <div className="container">
                <div className="text-center">
                    <span className="section-eyebrow d-block">{partner.eyebrow}</span>
                    <h2 className="section-title section-title--center">
                        Growing With the Businesses <span className="about-accent">Families Trust</span>
                    </h2>
                    <p className="about-partner__text">{partner.text}</p>
                </div>
                <div className="about-partner__cards">
                    {partner.cards.map((c) => (
                        <a className="about-partner__card" href="#" key={c.title}>
                            <img className="about-partner__icon" src={`/assets/images/${c.icon}`} alt="" />
                            <h3>{c.title}</h3>
                            <p>{c.text}</p>
                            <span className="link-arrow">Read more <img src="/assets/images/arrow-line-dark.svg" alt="" /></span>
                        </a>
                    ))}
                </div>
            </div>
        </DoodleSection>
    );
}