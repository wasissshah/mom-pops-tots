"use client";

import SafeInput from "@/components/ui/SafeInput";
import { join } from "@/data/about";

export default function JoinSection() {
    return (
        <section className="about-join">
            <div className="container">
                <form className="about-join__box" onSubmit={(e) => e.preventDefault()}>
                    <div className="about-join__media">
                        <div className="pebble-img pebble-img--pink about-join__a"><img src={join.imgA} alt="" /></div>
                        <div className="pebble-img pebble-img--green about-join__b"><img src={join.imgB} alt="" /></div>
                    </div>
                    <div className="about-join__body">
                        <span className="section-eyebrow d-block">{join.eyebrow}</span>
                        <h2 className="about-join__title">{join.title}</h2>
                        <p className="about-join__text">{join.text}</p>
                        <div className="about-join__form">
                            <SafeInput className="about-join__input" type="tel" placeholder="Enter Your Phone" aria-label="Phone number" />
                            <button className="btn btn-primary btn-primary--green" type="submit">Subscribe</button>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    );
}