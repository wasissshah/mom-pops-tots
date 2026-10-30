"use client";

import type { Settings } from "react-slick";
import CardsCarousel from "@/components/ui/CardsCarousel";
import DoodleSection from "@/components/ui/DoodleSection";
import { team, teamSocials } from "@/data/about";

const settings: Settings = {
    slidesToShow: 4,
    infinite: false,
    responsive: [
        { breakpoint: 1200, settings: { slidesToShow: 3, slidesToScroll: 3 } },
        { breakpoint: 992, settings: { slidesToShow: 2, slidesToScroll: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
};

export default function TeamSection() {
    return (
        <DoodleSection className="about-team">
            <img className="doodle about-team__doodle" src="/assets/images/trophy.svg" alt="" />
            <div className="container">
                <div className="text-center">
                    <span className="section-eyebrow d-block">Our people</span>
                    <h2 className="section-title section-title--center">The People Behind the Village.</h2>
                </div>
                <CardsCarousel
                    settings={settings}
                    slideCount={team.length}
                    sliderClassName="about-team__slider"
                    dotsClassName="about-team__dots"
                    prevClassName="about-team__prev"
                    nextClassName="about-team__next"
                >
                    {team.map((m, i) => (
                        <div className="about-team__slide" key={i}>
                            <div className={`pebble-img ${m.tone === "blue" ? "" : `pebble-img--${m.tone}`} about-team__photo`}>
                                <img src={m.img} alt={m.name} />
                            </div>
                            <h3 className="about-team__name">{m.name}</h3>
                            <p className="about-team__role">{m.role}</p>
                            <p className="about-team__text">{m.text}</p>
                            <div className="about-team__socials">
                                {teamSocials.map((s) => (
                                    <a key={s.label} className={`social-pebble social-pebble--${s.cls}`} href="#" aria-label={s.label}>
                                        <img src={`/assets/images/${s.icon}.svg`} alt="" width={18} height={18} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </CardsCarousel>
            </div>
        </DoodleSection>
    );
}