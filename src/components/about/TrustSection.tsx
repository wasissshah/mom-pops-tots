"use client";

import type { Settings } from "react-slick";
import CardsCarousel from "@/components/ui/CardsCarousel";
import DoodleSection from "@/components/ui/DoodleSection";
import { trust } from "@/data/about";

const settings: Settings = {
    slidesToShow: 3,
    infinite: false,
    responsive: [
        { breakpoint: 1200, settings: { slidesToShow: 2, slidesToScroll: 2 } },
        { breakpoint: 768, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
};

export default function TrustSection() {
    return (
        <DoodleSection className="about-trust">
            <img className="doodle about-trust__doodle" src="/assets/images/pencil.svg" alt="" />
            <div className="container">
                <div className="row align-items-center g-5">
                    <div className="col-lg-5">
                        <div className="about-trust__media">
                            <div className="pebble-img pebble-img--green about-trust__small"><img src={trust.imgSmall} alt="" /></div>
                            <div className="pebble-img pebble-img--pink about-trust__large"><img src={trust.imgLarge} alt="" /></div>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <span className="section-eyebrow d-block">{trust.eyebrow}</span>
                        <h2 className="section-title">
                            Real Families. Useful Knowledge.
                            <br />
                            <span className="about-accent">Trusted Voices.</span>
                        </h2>
                        <ul className="about-trust__points">
                            {trust.points.map((p) => (
                                <li key={p.n}>
                                    <span className={`about-trust__num about-trust__num--${p.tone}`}>{p.n}</span>
                                    <div>
                                        <h3>{p.title}</h3>
                                        <p>{p.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <CardsCarousel
                    settings={settings}
                    slideCount={trust.articles.length}
                    sliderClassName="about-trust__slider"
                    dotsClassName="about-trust__dots"
                    prevClassName="about-trust__prev"
                    nextClassName="about-trust__next"
                >
                    {trust.articles.map((a, i) => (
                        <div className="about-trust__slide" key={i}>
                            <a className="about-trust__card" href="/e-magazine/detail">
                                <div className="pebble-img about-trust__thumb"><img src={a.img} alt="" /></div>
                                <div>
                                    <div className="about-trust__meta"><span>{a.tag}</span><span>{a.time}</span></div>
                                    <h4>{a.title}</h4>
                                </div>
                            </a>
                        </div>
                    ))}
                </CardsCarousel>
                <div className="text-center mt-3 mt-md-4">
                    <a className="btn btn-primary btn-primary--green" href="/e-magazine/category">Explore more articles</a>
                </div>
            </div>
        </DoodleSection>
    );
}