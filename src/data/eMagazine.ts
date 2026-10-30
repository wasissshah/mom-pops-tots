// Static content for the E-Magazine page (replace with API data later).
// Images are placeholders from /assets/images, swap them for the real article photos.

export type Tone = "yellow" | "green" | "pink";

export type Article = {
    img: string;
    category: string;
    date: string;
    author: string;
    readTime: string;
    title: string;
    text: string;
    tone: Tone;
    href?: string;
};

export type MiniArticle = {
    img: string;
    tag: string;
    tone: Tone;
    title: string;
    date: string;
    href?: string;
};

export const emagazineHero = {
    img: "/assets/images/hero1.jpg",
    eyebrow: "E-Magazine . Family Life",
    title: "Raising Bilingual Kids in a",
    highlight: "Multicultural City",
    text: "Explore expert insights, real stories and practical tips for every stage of family life.",
    author: "Amira Hassan",
    avatar: "/assets/images/img2.jpg",
    date: "Sep 12, 2026",
    href: "/e-magazine/detail",
};

export const moreFromMagazine: MiniArticle[] = [
    { img: "/assets/images/img1.jpg", tag: "Things To Do", tone: "yellow", title: "Free Family Beach Days in Dubai", date: "21 Sep, 2026" },
    { img: "/assets/images/img2.jpg", tag: "Education", tone: "green", title: "Nursery Checklists Every Parent Needs", date: "21 Sep, 2026" },
    { img: "/assets/images/hero2.jpg", tag: "Baby", tone: "pink", title: "Newborn Sleep Myths, Busted", date: "21 Sep, 2026" },
    { img: "/assets/images/hero3.jpg", tag: "Kids", tone: "yellow", title: "Indoor Play Spots Worth the Drive", date: "21 Sep, 2026" },
    { img: "/assets/images/hero1.jpg", tag: "Health", tone: "green", title: "Screen Time That Actually Works", date: "21 Sep, 2026" },
];

const TEXT = "Real strategies from MPT parents who've moved past timeouts and towards connection-based discipline.";
const IMAGES = [
    "/assets/images/img1.jpg",
    "/assets/images/img2.jpg",
    "/assets/images/hero2.jpg",
    "/assets/images/hero3.jpg",
];
const TONES: Tone[] = ["yellow", "green", "pink", "yellow"];

// Builds 8 article cards for one category (placeholder copy from the design, titles repeat)
function makeArticles(category: string, titles: string[], count = 8): Article[] {
    return Array.from({ length: count }, (_, i) => titles[i % titles.length]).map((title, i) => ({
        img: IMAGES[i % IMAGES.length],
        category,
        date: "21 Sep, 2026",
        author: "Sophie Voelzing",
        readTime: "5 min read",
        title,
        text: TEXT,
        tone: TONES[i % TONES.length],
    }));
}

const generalTitles = [
    "What Actually Works",
    "When to Step In (and When Not To)",
    "Talking to Toddlers",
    "The Truth About “Perfect” Parenting",
];
const babyTitles = [
    "Newborn Sleep Myths, Busted",
    "Sibling Rivalry: A Survival Guide",
    "Co-Parenting Across Two Homes",
    "Setting Boundaries Without Guilt",
];

export const parentingArticles = makeArticles("Parenting", generalTitles);
export const pregnancyArticles = makeArticles("Pregnancy & Baby", babyTitles);
export const kidsArticles = makeArticles("Kids", generalTitles);
export const educationArticles = makeArticles("Education", generalTitles);
export const healthArticles = makeArticles("Health & Wellness", generalTitles);
export const familyLifeArticles = makeArticles("Family Life", generalTitles);

// Categories grid: 4 articles per category, the grid shows the first 12 of the chosen filter
export const categoryArticles: Article[] = [
    ...parentingArticles.slice(0, 4),
    ...pregnancyArticles.slice(0, 4),
    ...educationArticles.slice(0, 4),
    ...kidsArticles.slice(0, 4),
    ...healthArticles.slice(0, 4),
    ...familyLifeArticles.slice(0, 4),
];

export const categoryFilters: { label: string; value: string | null }[] = [
    { label: "All", value: null },
    { label: "Parenting", value: "Parenting" },
    { label: "Pregnancy", value: "Pregnancy & Baby" },
    { label: "Kids", value: "Kids" },
    { label: "Education", value: "Education" },
    { label: "Health", value: "Health & Wellness" },
    { label: "Family Life", value: "Family Life" },
];