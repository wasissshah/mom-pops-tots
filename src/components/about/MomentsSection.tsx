import DoodleSection from "@/components/ui/DoodleSection";
import { momentsBottom, momentsTop, type Moment } from "@/data/about";

function Row({ items }: { items: Moment[] }) {
    return (
        <div className="about-moments__row">
            {items.map((m, i) => (
                <div className={`about-moment about-moment--${m.tone}${m.wide ? " about-moment--wide" : ""}`} key={i}>
                    <img src={m.img} alt="" />
                    {m.label && <span className="tag">{m.label}</span>}
                </div>
            ))}
        </div>
    );
}

const socials = [
    { cls: "pink", icon: "instagram", label: "Instagram" },
    { cls: "blue", icon: "facebook", label: "Facebook" },
    { cls: "green", icon: "whatsapp", label: "WhatsApp" },
    { cls: "yellow", icon: "linkedin", label: "LinkedIn" },
];

export default function MomentsSection() {
    return (
        <DoodleSection className="about-moments">
            <img className="doodle about-moments__doodle" src="/assets/images/camera.svg" alt="" />
            <div className="container text-center">
                <span className="section-eyebrow d-block">Latest moments</span>
                <h2 className="section-title section-title--center">Life With MPT.</h2>
            </div>
            <div className="about-moments__rows">
                <Row items={momentsTop} />
                <Row items={momentsBottom} />
            </div>
            <div className="container text-center">
                <a className="btn btn-primary btn-primary--green" href="#">Follow MPT</a>
                <div className="about-moments__socials">
                    {socials.map((s) => (
                        <a key={s.label} className={`social-pebble social-pebble--${s.cls}`} href="#" aria-label={s.label}>
                            <img src={`/assets/images/${s.icon}.svg`} alt="" width={18} height={18} />
                        </a>
                    ))}
                </div>
            </div>
        </DoodleSection>
    );
}