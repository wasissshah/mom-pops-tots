"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Put the real WhatsApp group invite link here
const WHATSAPP_URL = "https://chat.whatsapp.com/HaNgqGUfrH1LaOrak1SJhD";

// Text of the modal. Every field is optional: what is left out falls back to the "Coming soon" text.
export type ModalContent = { eyebrow?: string; title?: string; titleAccent?: string; lead?: string; text?: string };

const COMING_SOON: Required<ModalContent> = {
    eyebrow: "Coming soon",
    title: "Watch This",
    titleAccent: "Space!",
    lead: "This page is coming soon. Stay tuned for exciting updates!",
    text: "Want to be the first to know? Join our WhatsApp Group and stay on top of all the latest updates.",
};

// Opens the modal from code with your own text, e.g. after a form is sent:
//   openModal({ eyebrow: "Registration", title: "Thank", titleAccent: "You!", lead: "You are registered." })
// openModal() with nothing shows the "Coming soon" text. The WhatsApp button is always shown.
export function openModal(content?: ModalContent) {
    window.dispatchEvent(new CustomEvent<ModalContent | undefined>("open-coming-soon", { detail: content }));
}

// Any link with href="#coming-soon" opens this modal (e.g. the Podcasts menu item).
// It can also be opened from code with openModal() above.
export default function ComingSoonModal() {
    const [open, setOpen] = useState(false);
    const [content, setContent] = useState<Required<ModalContent>>(COMING_SOON);
    const closeRef = useRef<HTMLButtonElement>(null);

    const close = useCallback(() => setOpen(false), []);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const link = (e.target as HTMLElement | null)?.closest?.('a[href="#coming-soon"]');
            if (!link) return;
            e.preventDefault();
            e.stopPropagation();
            // close the mobile drawer if the link was inside it
            document.querySelector<HTMLElement>("#mainMenu.show [data-bs-dismiss='offcanvas']")?.click();
            // close an open dropdown (e.g. Register / Login) – clicking its toggle again lets Bootstrap hide it
            link.closest(".dropdown-menu.show")?.parentElement
                ?.querySelector<HTMLElement>("[data-bs-toggle='dropdown']")?.click();
            setContent(COMING_SOON);
            setOpen(true);
        };
        const onOpen = (e: Event) => {
            setContent({ ...COMING_SOON, ...((e as CustomEvent<ModalContent | undefined>).detail ?? {}) });
            setOpen(true);
        };
        document.addEventListener("click", onClick, true);
        window.addEventListener("open-coming-soon", onOpen);
        return () => {
            document.removeEventListener("click", onClick, true);
            window.removeEventListener("open-coming-soon", onOpen);
        };
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open, close]);

    if (!open) return null;

    return (
        <div className="coming-modal" onClick={close}>
            <div
                className="coming-modal__box"
                role="dialog"
                aria-modal="true"
                aria-labelledby="comingModalTitle"
                onClick={(e) => e.stopPropagation()}
            >
                <button ref={closeRef} className="coming-modal__close" type="button" aria-label="Close" onClick={close}>
                    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
                        <path d="M6 6L32 32M32 6L6 32" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
                    </svg>
                </button>

                <img className="coming-modal__doodle coming-modal__doodle--sun" src="/assets/images/sun.svg" alt="" />
                <img className="coming-modal__doodle coming-modal__doodle--bird" src="/assets/images/bird.svg" alt="" />

                <div className="coming-modal__body">
                    <span className="coming-modal__eyebrow">{content.eyebrow}</span>
                    <h2 className="coming-modal__title" id="comingModalTitle">
                        {content.title} {content.titleAccent && <span>{content.titleAccent}</span>}
                    </h2>
                    <p className="coming-modal__lead">{content.lead}</p>
                    {content.text && <p className="coming-modal__text">{content.text}</p>}
                    <a className="btn btn-primary btn-primary--green coming-modal__btn" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                        <span className="coming-modal__wa d-none d-lg-flex"><img src="/assets/images/whatsapp.svg" alt="" width={18} height={18} /></span>
                        <span>Join <span className="d-none d-lg-inline">our</span> WhatsApp Group</span>
                    </a>
                </div>
            </div>
        </div>
    );
}