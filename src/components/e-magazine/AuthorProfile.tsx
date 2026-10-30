"use client";

import Link from "next/link";
import DoodleSection from "@/components/ui/DoodleSection";
import { author as staticAuthor } from "@/data/eMagazineAuthor";
import { articleDetail } from "@/data/eMagazineDetail";
import type { Author } from "@/api/author";

// icon + colour of each social the API can return
const SOCIALS: Record<string, { cls: string; icon: string }> = {
    instagram: { cls: "pink", icon: "instagram" },
    facebook: { cls: "blue", icon: "facebook" },
    whatsapp: { cls: "green", icon: "whatsapp" },
    email: { cls: "pink", icon: "email" },
    linkedin: { cls: "blue", icon: "linkedin" },
    twitter: { cls: "green", icon: "social-twitter" },
    x: { cls: "green", icon: "social-twitter" },
};

// `author` comes from the API; without it the static design content is shown
export default function AuthorProfile({ author }: { author?: Author }) {
    const name = author?.name ?? staticAuthor.name;
    const avatar = author?.photo ?? staticAuthor.avatar;
    const role = author?.tag_line ?? (author ? "" : staticAuthor.role);
    const location = author ? author.location : staticAuthor.location;
    const bio = author ? (author.description ?? "").split(/\n+/).filter(Boolean) : staticAuthor.bio;
    const socials = author
        ? author.socials.filter((s) => SOCIALS[s.key]).map((s) => ({ ...SOCIALS[s.key], label: s.label, href: s.href }))
        : staticAuthor.socials.filter((s) => s.icon !== "copy");
    const backHref = author?.fromArticle ? `/e-magazine/detail?slug=${encodeURIComponent(author.fromArticle.slug)}` : "/e-magazine/detail";
    const backTitle = author?.fromArticle?.title ?? articleDetail.title;

    return (
        <DoodleSection className="emag-author">
            <img className="doodle emag-author__doodle emag-author__doodle--bubble" src="/assets/images/speech-bubble.svg" alt="" />
            <img className="doodle emag-author__doodle emag-author__doodle--trophy" src="/assets/images/trophy.svg" alt="" />
            <div className="container">
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                        <li className="breadcrumb-item"><Link href="/e-magazine">E-Magazine</Link></li>
                        <li className="breadcrumb-item"><Link href="/e-magazine/author">Authors</Link></li>
                        <li className="breadcrumb-item active" aria-current="page">
                            <Link href={backHref}>{backTitle}</Link>
                        </li>
                    </ol>
                </nav>

                <div className="emag-author__card">
                    <div className="pebble-img pebble-img--green emag-author__avatar">
                        <img src={avatar} alt={name} />
                    </div>
                    <div className="emag-author__body">
                        {location && <span className="tag tag--green emag-author__location">{location}</span>}
                        <h1 className="section-title emag-author__name">{name}</h1>
                        {role && <p className="emag-author__role">{role}</p>}
                        {bio.map((text, i) => (
                            <p className="emag-author__text" key={i}>{text}</p>
                        ))}
                        <div className="emag-author__socials">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    className={`social-pebble social-pebble--${s.cls}`}
                                    href={s.href}
                                    aria-label={s.label}
                                    {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                >
                                    <img src={`/assets/images/${s.icon}.svg`} alt="" width={20} height={20} />
                                </a>
                            ))}
                            <button
                                type="button"
                                className="social-pebble social-pebble--yellow"
                                aria-label="Copy link"
                                onClick={() => navigator.clipboard?.writeText(window.location.href)}
                            >
                                <img src="/assets/images/copy.svg" alt="" width={20} height={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </DoodleSection>
    );
}
