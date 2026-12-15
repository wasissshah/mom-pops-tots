"use client";

import DoodleSection from "@/components/ui/DoodleSection";
import { enquiryTypes } from "@/data/contact";

type Props = { selected: string; onSelect: (id: string) => void };

export default function EnquiryTypes({ selected, onSelect }: Props) {
    return (
        <DoodleSection className="enquiry-types">
            <img className="doodle enquiry-types__doodle" src="/assets/images/jellyfish.svg" alt="" />
            <div className="container" id="enquiry-types">
                <div className="text-center">
                    <span className="section-eyebrow d-block">Tell us why you’re here</span>
                    <h2 className="section-title section-title--center">How Can We Help?</h2>
                    <p className="enquiry-types__lead">Select what best describes your enquiry.</p>
                </div>
                <div className="row g-4">
                    {enquiryTypes.map((t) => (
                        <div className="col-md-6 col-lg-4" key={t.id}>
                            <button
                                type="button"
                                className={`enquiry-card${selected === t.id ? " is-selected" : ""}`}
                                onClick={() => onSelect(t.id)}
                                aria-pressed={selected === t.id}
                            >
                <span className={`enquiry-card__icon enquiry-card__icon--${t.tone}`}>
                  <img src={`/assets/images/${t.icon}`} alt="" width={64} height={64} />
                </span>
                                <h3>{t.title}</h3>
                                <p>{t.text}</p>
                                <span className="enquiry-card__select">
                  Select <img src="/assets/images/arrow-line-dark.svg" alt="" width={20} height={12} />
                </span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </DoodleSection>
    );
}