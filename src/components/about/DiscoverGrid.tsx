import DoodleSection from "@/components/ui/DoodleSection";
import { tiles } from "@/data/about";

export default function DiscoverGrid() {
    return (
        <DoodleSection className="about-discover">
            <img className="doodle about-discover__doodle" src="/assets/images/globe.svg" alt="" />
            <div className="container">
                <div className="text-center">
                    <span className="section-eyebrow d-block">Discover MPT</span>
                    <h2 className="section-title section-title--center">Everything Family, All in One Place.</h2>
                </div>
                <div className="about-discover__grid">
                    {tiles.map((t) =>
                            t.kind === "image" ? (
                                <a key={t.area} className={`about-tile about-tile--image about-tile--${t.tone} about-tile--${t.shape} about-tile--${t.area}`} href={t.href}>
                                    <img src={t.img} alt="" />
                                    <span className="about-tile__caption">
                  <span className="tag">{t.tag}</span>
                  <strong>{t.caption}</strong>
                </span>
                                </a>
                            ) : (
                                <a key={t.area} className={`about-tile about-tile--info about-tile--${t.tone} about-tile--${t.area}`} href={t.href}>
                                    <span className="about-tile__arrow" aria-hidden>&rarr;</span>
                                    <strong className="about-tile__title">{t.title}</strong>
                                    <span className="about-tile__text">{t.text}</span>
                                </a>
                            ),
                    )}
                </div>
            </div>
        </DoodleSection>
    );
}