// Static content for the E-Magazine "All Articles" page (replace with API data later).
import {
    educationArticles,
    familyLifeArticles,
    healthArticles,
    kidsArticles,
    parentingArticles,
    pregnancyArticles,
    type Article,
} from "@/data/eMagazine";

// 4 articles from each category, in the order of the design (16 shown at first)
export const allArticles: Article[] = [
    ...parentingArticles.slice(0, 4),
    ...pregnancyArticles.slice(0, 4),
    ...kidsArticles.slice(0, 4),
    ...educationArticles.slice(0, 4),
    ...healthArticles,
    ...familyLifeArticles,
];

export const articleFilters: { label: string; value: string | null }[] = [
    { label: "All", value: null },
    { label: "Parenting", value: "Parenting" },
    { label: "Pregnancy", value: "Pregnancy & Baby" },
    { label: "Kids", value: "Kids" },
    { label: "Education", value: "Education" },
    { label: "Health", value: "Health & Wellness" },
    { label: "Family Life", value: "Family Life" },
];

export const PAGE_SIZE = 16;