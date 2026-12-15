"use client";

import SafeInput from "@/components/ui/SafeInput";

export default function NewsletterBand({ title = "Never miss any Article" }: { title?: string }) {
    return (
        <section className="emag-newsletter">
            <div className="container">
                <form className="emag-newsletter__box" onSubmit={(e) => e.preventDefault()}>
                    <div className="emag-newsletter__body">
                        <h2 className="emag-newsletter__title">{title}</h2>
                        <p className="emag-newsletter__text">Subscribe here for up-to-date information from Moms Pops and Tots.</p>
                    </div>
                    <div className="emag-newsletter__form">
                        <SafeInput className="emag-newsletter__input" type="email" placeholder="Your email address" aria-label="Email address" />
                        <button className="btn btn-primary btn-primary--green" type="submit">Subscribe</button>
                    </div>
                </form>
            </div>
        </section>
    );
}