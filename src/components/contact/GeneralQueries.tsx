"use client";

import { useState } from "react";
import DoodleSection from "@/components/ui/DoodleSection";
import SafeInput from "@/components/ui/SafeInput";
import { contactSteps, contactTopics, enquiryTypes, eventInterests } from "@/data/contact";

type Props = { selected: string };

export default function GeneralQueries({ selected }: Props) {
    const [fileName, setFileName] = useState("");
    const [agree, setAgree] = useState(true);
    const type = enquiryTypes.find((t) => t.id === selected) ?? enquiryTypes[0];
    const topic = contactTopics.find((t) => t.toLowerCase().startsWith(type.title.split(" ")[0].toLowerCase())) ?? "Event & Exhibitions";

    return (
        <DoodleSection className="contact-form">
            <img className="doodle contact-form__doodle" src="/assets/images/envelope.svg" alt="" />
            <div className="container" id="contact-form">
                <div className="row g-5">
                    <div className="col-lg-8">
                        <span className="section-eyebrow d-block">Let’s connect for</span>
                        <h2 className="section-title">{type.title === "General Enquiry" ? "General Queries" : type.title}</h2>
                        <p className="contact-form__lead">Share a few details with us and we’ll make sure your enquiry reaches the right team.</p>
                        <p className="contact-form__contact">info@momspopsandtots.com Or Contact Us: 054 923 1001</p>

                        <form className="contact-card" onSubmit={(e) => e.preventDefault()}>
                            <h3 className="contact-card__title">Send Us a Message</h3>
                            <p className="contact-card__sub">Fill out the form below and we’ll get back to you within 24 hours.</p>

                            <div className="row g-3">
                                <div className="col-md-4">
                                    <label className="form-label" htmlFor="cfName">Full Name</label>
                                    <div className="contact-card__search"><SafeInput className="form-control" id="cfName" type="text" placeholder="Enter your name" /></div>
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label" htmlFor="cfEmail">Email Address</label>
                                    <div className="contact-card__search"><SafeInput className="form-control" id="cfEmail" type="email" placeholder="your.email@example.com" /></div>
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label" htmlFor="cfCompany">Company / Organization</label>
                                    <SafeInput className="form-control" id="cfCompany" type="text" placeholder="Enter your company name" />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label" htmlFor="cfPhone">Contact Number</label>
                                    <div className="d-flex gap-2">
                                        <SafeInput className="form-control phone-code" type="text" defaultValue="947" aria-label="Country code" />
                                        <SafeInput className="form-control" id="cfPhone" type="tel" />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label" htmlFor="cfAbout">I’m contacting MPT about</label>
                                    <select className="form-select" id="cfAbout" key={topic} defaultValue={topic}>
                                        {contactTopics.map((t) => <option key={t}>{t}</option>)}
                                        {!contactTopics.includes(topic) && <option>{topic}</option>}
                                    </select>
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label" htmlFor="cfSubject">Subject</label>
                                    <SafeInput className="form-control" id="cfSubject" type="text" placeholder="How can we help?" />
                                </div>
                            </div>

                            <div className="contact-card__event">
                                <h4>Event details</h4>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label" htmlFor="cfInterest">I am interested in</label>
                                        <select className="form-select" id="cfInterest" defaultValue="Speaking">
                                            {eventInterests.map((t) => <option key={t}>{t}</option>)}
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label" htmlFor="cfEvent">Event Name (if applicable)</label>
                                        <SafeInput className="form-control" id="cfEvent" type="text" placeholder="Which event are you asking about?" />
                                    </div>
                                </div>
                            </div>

                            <label className="form-label" htmlFor="cfMessage">Message</label>
                            <textarea className="form-control" id="cfMessage" rows={6} placeholder="Tell us about your requirements..." />

                            <span className="form-label d-block mt-4">Attachment (optional)</span>
                            <label className="btn btn-brand-outline contact-card__upload">
                                Upload a file
                                <input type="file" hidden accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} />
                            </label>
                            <p className="contact-card__hint">{fileName || "PDF, JPG, PNG, DOC or DOCX · up to 10 MB"}</p>

                            <label className="contact-card__agree">
                                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                                <span className="contact-card__check" aria-hidden="true" />
                                <span>I agree to MPT’s <a href="#">Privacy Policy</a> and consent to being contacted regarding this enquiry. *</span>
                            </label>

                            <div className="contact-card__footer">
                                <p className="contact-card__privacy">
                                    <img src="/assets/images/lock-icon.svg" alt="" width={10} height={12} /> Your information is safe with us. We only use your details to respond to your enquiry.
                                </p>
                                <button className="btn btn-primary" type="submit" disabled={!agree}>Send inquiry</button>
                            </div>
                        </form>
                    </div>

                    <div className="col-lg-4">
                        <img className="contact-form__photo" src="/assets/images/img1.jpg" alt="Children raising their hands in class" />
                        <span className="section-eyebrow d-block mt-5">Let’s connect for</span>
                        <ol className="contact-steps">
                            {contactSteps.map((s, i) => (
                                <li key={s.title}>
                                    <span className="contact-steps__num">{i + 1}</span>
                                    <div>
                                        <h4>{s.title}</h4>
                                        <p>{s.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </DoodleSection>
    );
}