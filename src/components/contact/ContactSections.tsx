"use client";

import { useState } from "react";
import EnquiryTypes from "@/components/contact/EnquiryTypes";
import GeneralQueries from "@/components/contact/GeneralQueries";

// Holds the selected enquiry type so the cards and the form stay in sync
export default function ContactSections() {
    const [selected, setSelected] = useState("general");

    const select = (id: string) => {
        setSelected(id);
        document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <>
            <EnquiryTypes selected={selected} onSelect={select} />
            <GeneralQueries selected={selected} />
        </>
    );
}