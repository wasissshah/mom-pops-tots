"use client";

import { useState } from "react";
import DoodleSection from "@/components/ui/DoodleSection";
import { stages } from "@/data/about";

export default function JourneySection() {
    const [active, setActive] = useState(0);
    const stage = stages[active];

    return (
        <DoodleSection className="about-journey">
            <img className="doodle about-journey__doodle" src="/assets/images/jellyfish.svg" alt="" />
            <div className="container">
                <div className="text-center">
                    <span className="section-eyebrow d-block">Your journey with MPT</span>
                    <h2 className="section-title section-title--center">Wherever You Are in the Journey.</h2>
                    <div className="emag-filters">
                        {stages.map((s, i) => (
                            <button
                                key={s.label}
                                type="button"
                                className={`btn emag-filter ${i === active ? "btn-primary" : "btn-brand-outline"}`}
                                onClick={() => setActive(i)}
                            >
                                {s.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="about-journey__card">
                    <div className="about-journey__photo"><img src={stage.img} alt="" /></div>
                    <div className="about-journey__info">
                        <span className="tag tag--pink">Stage {active + 1} of {stages.length}</span>
                        <h3>{stage.title}</h3>
                        <p>{stage.text}</p>
                    </div>
                    <ul className="about-journey__list">
                        {stage.items.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </DoodleSection>
    );
}