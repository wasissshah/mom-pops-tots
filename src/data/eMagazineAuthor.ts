// Static content for the E-Magazine author page (replace with API data later).
import { educationArticles, kidsArticles, parentingArticles, pregnancyArticles, type Article } from "@/data/eMagazine";

export const author = {
    name: "Amira Hassan",
    avatar: "/assets/images/img2.jpg",
    location: "Based in Dubai",
    role: "Parenting & Family Life Contributor",
    bio: [
        "Walk into any playground in Dubai on a Friday morning and you'll hear it before you see it — Arabic tumbling into English, a burst of Tagalog, someone's grandmother calling out in Malayalam. For the families raising children here, multilingualism isn't a nice-to-have milestone tracked on a fridge chart. It's simply how the neighbourhood talks.",
        "But raising a child who is genuinely comfortable moving between languages — not just able to repeat a few phrases, but able to think, joke and argue in more than one — takes more than exposure. We spoke to five MPT families about what actually worked for them, and a few clear patterns emerged.Walk into any playground in Dubai on a Friday morning and you'll hear it before you see it — Arabic tumbling into English, a burst of Tagalog, someone's grandmother calling out in Malayalam. For the families raising children here, multilingualism isn't a nice-to-have milestone tracked on a fridge chart. It's simply how the neighbourhood talks.",
        "But raising a child who is genuinely comfortable moving between languages — not just able to repeat a few phrases, but able to think, joke and argue in more than one — takes more than exposure. We spoke to five MPT families about what actually worked for them, and a few clear patterns emerged.",
    ],
    socials: [
        { cls: "pink", icon: "instagram", label: "Instagram", href: "#" },
        { cls: "blue", icon: "facebook", label: "Facebook", href: "#" },
        { cls: "green", icon: "whatsapp", label: "WhatsApp", href: "#" },
        { cls: "pink", icon: "email", label: "Email", href: "#" },
        { cls: "blue", icon: "linkedin", label: "LinkedIn", href: "#" },
        { cls: "green", icon: "social-twitter", label: "X", href: "#" },
        { cls: "yellow", icon: "copy", label: "Copy link", href: "#" },
    ],
};

// 12 articles written by the author: 4 each from Parenting, Pregnancy & Baby and Kids (like the design)
export const authorArticles: Article[] = [
    ...parentingArticles.slice(0, 4),
    ...pregnancyArticles.slice(0, 4),
    ...kidsArticles.slice(0, 4),
    ...educationArticles.slice(0, 4),
];

export const authorFilters: { label: string; value: string | null }[] = [
    { label: "All", value: null },
    { label: "Parenting", value: "Parenting" },
    { label: "Pregnancy", value: "Pregnancy & Baby" },
    { label: "Kids", value: "Kids" },
    { label: "Education", value: "Education" },
    { label: "Health", value: "Health & Wellness" },
    { label: "Family Life", value: "Family Life" },
];

export const AUTHOR_PAGE_SIZE = 12;