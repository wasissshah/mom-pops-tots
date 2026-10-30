import DoodleSection from "@/components/ui/DoodleSection";
import { cities } from "@/data/about";

const tagTone: Record<string, string> = { yellow: "", green: " tag--green", pink: " tag--pink" };

export default function CitySection() {
    return (
        <DoodleSection className="about-city">
            <img className="doodle about-city__doodle" src="/assets/images/globe.svg" alt="" />
            <div className="container">
                <div className="text-center">
                    <span className="section-eyebrow d-block">{cities.eyebrow}</span>
                    <h2 className="section-title section-title--center">Your Family. Your City. Your MPT.</h2>
                    <p className="about-city__text">{cities.text}</p>
                </div>
                <div className="row g-4 g-xxl-5">
                    {cities.items.map((c) => (
                        <div className="col-sm-6 col-xl-3" key={c.name}>
                            <a className={`card-v2 card-v2--article card-v2--city card-v2--${c.tone}`} href="/event">
                                <div className="card-v2__media">
                                    <img src={c.img} alt="" />
                                    <div className="card-v2__chips">
                                        <span className={`tag${tagTone[c.tone]}`}>{c.name}</span>
                                    </div>
                                </div>
                            </a>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-3">
                    <a className="btn btn-primary btn-primary--green" href="/event">Explore all city</a>
                </div>
            </div>
        </DoodleSection>
    );
}