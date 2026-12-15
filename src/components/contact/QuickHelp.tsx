"use client";

import { useState } from "react";
import DoodleSection from "@/components/ui/DoodleSection";
import { contactFaqs } from "@/data/contact";

export default function QuickHelp() {
    const [open, setOpen] = useState(0);

    return (
        <DoodleSection className="quick-help">
            <img className="doodle quick-help__doodle" src="/assets/images/pencil.svg" alt="" />
            <div className="container" id="quick-help">
                <div className="row g-5">
                    <div className="col-lg-4">
                        <span className="section-eyebrow d-block">Quick help</span>
                        <h2 className="section-title">You Might Find Your <span>Answer Here</span></h2>
                        <p className="quick-help__lead">Looking for something specific? These quick answers might help.</p>
                        <div className="quick-help__box">
                            <h3>Still need help?</h3>
                            <a className="btn btn-primary btn-primary--green" href="#contact-form">Send us a message</a>
                        </div>
                    </div>
                    <div className="col-lg-8">
                        <ul className="faq">
                            {contactFaqs.map((f, i) => (
                                <li key={f.q} className={i === open ? "is-open" : ""}>
                                    <button type="button" aria-expanded={i === open} onClick={() => setOpen(i === open ? -1 : i)}>
                                        <span>{f.q}</span>
                                        <i aria-hidden="true" />
                                    </button>
                                    {i === open && (
                                        <div className="faq__body">
                                            {f.a.map((p) => <p key={p}>{p}</p>)}
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </DoodleSection>
    );
}