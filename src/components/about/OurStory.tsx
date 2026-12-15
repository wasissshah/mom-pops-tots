import DoodleSection from "@/components/ui/DoodleSection";
import { aboutStory as story } from "@/data/about";

export default function OurStory() {
    return (
        <DoodleSection className="about-story">
            <img className="doodle about-story__doodle" src="/assets/images/pencil-green.svg" alt="" />
            <div className="container">
                <div className="row align-items-center g-5">
                    <div className="col-lg-5">
                        <div className="about-story__media">
                            <img src={story.img} alt="" />
                            <span className="about-story__badge">{story.badge}</span>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <span className="section-eyebrow d-block">{story.eyebrow}</span>
                        <h2 className="section-title">
                            {story.title}
                            <br />
                            <span className="about-accent">{story.highlight}</span>
                        </h2>
                        <p className="about-story__text">{story.intro}</p>
                        <h3 className="about-story__lead">{story.lead}</h3>
                        <p className="about-story__text">{story.text}</p>
                    </div>
                </div>
            </div>
        </DoodleSection>
    );
}