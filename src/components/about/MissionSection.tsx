import DoodleSection from "@/components/ui/DoodleSection";
import { mission } from "@/data/about";

export default function MissionSection() {
    return (
        <DoodleSection className="about-mission">
            <div className="container text-center">
                <span className="section-eyebrow d-block">{mission.eyebrow}</span>
                <h2 className="about-mission__title">
                    To make family life more <span>connected</span>,
                    <br />
                    <span>informed</span> and <span>rewarding</span>.
                </h2>
                <p className="about-mission__text">{mission.text}</p>
                <div className="row g-4 about-mission__values">
                    {mission.values.map((v) => (
                        <div className="col-sm-6 col-lg-3" key={v.title}>
                            <img className="about-mission__icon" src={`/assets/images/${v.icon}`} alt="" />
                            <h3 className="about-mission__name">{v.title}</h3>
                            <p>{v.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </DoodleSection>
    );
}