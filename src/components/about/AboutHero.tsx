import DoodleSection from "@/components/ui/DoodleSection";
import { aboutHero as hero } from "@/data/about";

export default function AboutHero() {
    return (
        <DoodleSection className="about-hero">
            <img className="doodle about-hero__doodle about-hero__doodle--bird" src="/assets/images/bird.svg" alt="" />
            <img className="doodle about-hero__doodle about-hero__doodle--rocket" src="/assets/images/paper-plan.svg" alt="" />
            <img className="doodle about-hero__doodle about-hero__doodle--bulb" src="/assets/images/bulb.svg" alt="" />
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-7">
                        <span className="about-hero__eyebrow">{hero.eyebrow}</span>
                        <h1 className="about-hero__title">
                            {hero.title} <span>{hero.highlight}</span>
                        </h1>
                        <p className="about-hero__text">{hero.text}</p>
                        <a className="btn btn-primary" href={hero.cta.href}>{hero.cta.label}</a>
                    </div>
                    <div className="col-lg-5">
                        <div className="about-hero__media">
                            <div className="pebble-img pebble-img--pink about-hero__main"><img src={hero.main} alt="" /></div>
                            <div className="pebble-img pebble-img--yellow about-hero__small about-hero__small--top"><img src={hero.top} alt="" /></div>
                            <div className="pebble-img pebble-img--green about-hero__small about-hero__small--bottom"><img src={hero.bottom} alt="" /></div>
                        </div>
                    </div>
                </div>
            </div>
        </DoodleSection>
    );
}