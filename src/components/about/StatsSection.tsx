import DoodleSection from "@/components/ui/DoodleSection";
import { stats } from "@/data/about";

export default function StatsSection() {
    return (
        <DoodleSection className="about-stats">
            <img className="doodle about-stats__doodle" src="/assets/images/sun.svg" alt="" />
            <div className="container text-center">
                <span className="section-eyebrow d-block">Our community</span>
                <h2 className="section-title section-title--center">Our Village Is Growing.</h2>
                <div className="row g-4 about-stats__list">
                    {stats.map((s) => (
                        <div className="col-6 col-lg-3" key={s.label}>
                            <div className={`about-stat about-stat--${s.tone}`}>
                                <span className="about-stat__blob"><strong>{s.value}</strong></span>
                                <h3>{s.label}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DoodleSection>
    );
}