import type { Settings } from "react-slick";
import CardsCarousel from "@/components/ui/CardsCarousel";
import DoodleSection from "@/components/ui/DoodleSection";
import { brandCards } from "@/data/contact";

const settings: Settings = {
    slidesToShow: 4,
    infinite: false,
    responsive: [
        { breakpoint: 1200, settings: { slidesToShow: 3 } },
        { breakpoint: 992, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
};

export default function BrandsCarousel() {
    return (
        <DoodleSection className="brands">
            <img className="doodle brands__doodle" src="/assets/images/globe.svg" alt="" />
            <div className="container">
                <div className="text-center">
                    <span className="section-eyebrow d-block">For brands and businesses</span>
                    <h2 className="section-title section-title--center">For brands and businesses</h2>
                    <p className="brands__lead">Connect your brand with a growing community of parents and families through MPT’s digital platforms, content, events and advertising opportunities.</p>
                </div>
                <CardsCarousel
                    settings={settings}
                    slideCount={brandCards.length}
                    sliderClassName="brands__slider"
                    dotsClassName="brands__dots"
                    prevClassName="brands__prev"
                    nextClassName="brands__next"
                >
                    {brandCards.map((c) => (
                        <div key={c.title} className="brands__slide">
                            <article className="brand-card">
                                <div className="brand-card__img" style={{ backgroundImage: `url('${c.image}')` }}>
                                    <span className="tag tag--white">{c.tag}</span>
                                </div>
                                <h3>{c.title}</h3>
                                <p>{c.text}</p>
                                <a className="btn btn-primary btn-primary--green" href="#">Learn more</a>
                            </article>
                        </div>
                    ))}
                </CardsCarousel>
            </div>
        </DoodleSection>
    );
}