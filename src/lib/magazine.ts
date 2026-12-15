import type { Article, Tone } from "@/data/eMagazine";
import type { HomeMagazineArticle } from "@/api/home";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-09-02 09:00:00" -> "02 Sep, 2026"
export function formatArticleDate(value: string | null | undefined) {
  const m = value?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]} ${MONTHS[Number(m[2]) - 1]}, ${m[1]}` : "";
}

// "5 min read"; empty when the API sends no reading time
export const formatReadTime = (minutes?: number | null) => (minutes && minutes > 0 ? `${minutes} min read` : "");

export const formatViews = (views: number) => `${views.toLocaleString("en-US")} ${views === 1 ? "view" : "views"}`;

// API article -> shape used by ArticleCard
export function toArticle(a: HomeMagazineArticle, category: string, tone: Tone): Article {
  return {
    img: a.cover_image?.url ?? "/assets/images/hero1.jpg",
    category,
    date: formatArticleDate(a.published_at ?? a.updated_at),
    author: a.author?.name ?? "MPT",
    // reading_time when the API sends it, otherwise the number the API gives (views) shown as "min read"
    readTime: formatReadTime(a.reading_time ?? a.views),
    title: a.title,
    text: a.summary ?? "",
    tone,
    href: `/e-magazine/detail?slug=${encodeURIComponent(a.slug)}`,
  };
}
