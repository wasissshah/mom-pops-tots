import DoodleSection from "@/components/ui/DoodleSection";

export default function ContactHero() {
    return (
        <DoodleSection className="contact-hero">
            <img className="doodle contact-hero__doodle contact-hero__doodle--bird" src="/assets/images/bird.svg" alt="" />
            <img className="doodle contact-hero__doodle contact-hero__doodle--plane" src="/assets/images/paper-green.svg" alt="" />
            <img className="doodle contact-hero__doodle contact-hero__doodle--bulb" src="/assets/images/bulb.svg" alt="" />
            <div className="container">
                <div className="row align-items-center g-5">
                    <div className="col-lg-6">
                        <span className="section-eyebrow d-block">Contact us</span>
                        <h1 className="contact-hero__title">Let’s <span>Connect</span></h1>
                        <p>Whether you’re a parent with a question, a brand looking to collaborate, or simply want to know more about MPT, we’d love to hear from you.</p>
                        <p>Choose what you’d like to get in touch about and we’ll guide you to the right place.</p>
                        <div className="contact-hero__actions">
                            <a className="btn btn-primary" href="#enquiry-types">Choose your enquiry</a>
                            <a className="btn btn-brand-outline" href="#quick-help">Quick answers</a>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="contact-hero__visual">
                            <img className="contact-hero__main" src="/assets/images/hero1.jpg" alt="Family smiling at a laptop" />
                            <img className="contact-hero__sub contact-hero__sub--yellow" src="/assets/images/img2.jpg" alt="" />
                            <img className="contact-hero__sub contact-hero__sub--green" src="/assets/images/img1.jpg" alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </DoodleSection>
    );
}