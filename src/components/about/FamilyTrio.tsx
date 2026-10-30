import DoodleSection from "@/components/ui/DoodleSection";
import { trio } from "@/data/about";

const buttonTone: Record<string, string> = {
    pink: "btn btn-primary",
    blue: "btn btn-primary btn-primary--blue",
    yellow: "btn btn-primary btn-primary--yellow",
};

export default function FamilyTrio() {
    return (
        <DoodleSection className="about-trio">
            <img className="doodle about-trio__doodle about-trio__doodle--bird" src="/assets/images/bird.svg" alt="" />
            <img className="doodle about-trio__doodle about-trio__doodle--bulb" src="/assets/images/bulb.svg" alt="" />
            <img className="doodle about-trio__doodle about-trio__doodle--rocket" src="/assets/images/rocket.svg" alt="" />
            <div className="container">
                <div className="text-center">
                    <h2 className="about-wordmark" aria-label="Moms, Pops and Tots">
                        <span className="about-wordmark__moms">MOMS</span>
                        <span className="about-wordmark__pops">POPS</span>
                        <span className="about-wordmark__and">&amp;</span>
                        <span className="about-wordmark__tots">TOTS</span>
                    </h2>
                    <p className="about-trio__tagline">{trio.tagline}</p>
                </div>

                <div className="row g-4 about-trio__cols">
                    {trio.columns.map((c) => (
                        <div className="col-md-4 about-trio__col" key={c.tag}>
                            <div className={`pebble-img ${c.tone === "blue" ? "" : `pebble-img--${c.tone}`} about-trio__photo`}>
                                <img src={c.img} alt="" />
                            </div>
                            <span className={`tag about-trio__tag about-trio__tag--${c.tone}`}>{c.tag}</span>
                            <h3 className={`about-trio__title about-trio__title--${c.tone}`}>{c.title}</h3>
                            <p className="about-trio__text">{c.text}</p>
                            <a className={buttonTone[c.tone]} href="#">{c.cta}</a>
                        </div>
                    ))}
                </div>

                <div className="about-trio__journey">
                    <h3>{trio.journeyTitle}</h3>
                    <p>{trio.journeyText}</p>
                </div>
            </div>
        </DoodleSection>
    );
}