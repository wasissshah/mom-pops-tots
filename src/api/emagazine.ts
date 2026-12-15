// E-Magazine category page API — GET /api/v1/emagazine-category-article
// One request returns the featured article, the slider and every category with its articles.
import { apiGet, apiPost } from "./client";
import type { HomeAd, HomeMagazineArticle } from "./home";

export type EmagazineCategory = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  article_count: number;
  order: number;
  articles: HomeMagazineArticle[];
};

export type EmagazineCategoryPage = {
  featured: HomeMagazineArticle | null;
  slider: HomeMagazineArticle[];
  categories: EmagazineCategory[];
};

export type ArticleSocial = { key: string; label: string; value: string; href: string };

export type MagazineArticleDetail = HomeMagazineArticle & {
  body_html: string;
  reading_time: number | null;
  author_profile: {
    id: number;
    slug: string;
    name: string;
    tag_line: string | null;
    description: string | null;
    photo: string | null;
    location: { id: number; name: string } | null;
    socials: ArticleSocial[];
  } | null;
  tag_list: string[];
};

// `ads`: advertising banners targeted to this article page (shown in the side banner)
export type MagazineArticlePage = { article: MagazineArticleDetail; related: HomeMagazineArticle[]; ads?: HomeAd[] };

// GET /api/v1/magazines/{slug}: one article with its author and related reading
export async function getMagazineArticle(slug: string): Promise<MagazineArticlePage> {
  const json = await apiGet<{ data: MagazineArticlePage }>(`/api/v1/magazines/${encodeURIComponent(slug)}`);
  return json.data;
}

// per_category is capped at 24 by the API.
// Several components on one page ask for this data at the same time, so they share one request.
let categoryPageRequest: Promise<EmagazineCategoryPage> | null = null;

export function getEmagazineCategoryPage(): Promise<EmagazineCategoryPage> {
  if (!categoryPageRequest) {
    categoryPageRequest = apiGet<{ data: EmagazineCategoryPage }>("/api/v1/emagazine-category-article", {
      per_category: 24,
      slider_limit: 12,
    }).then((json) => json.data);

    // forget it shortly after it settles so later visits fetch fresh data
    const forget = () => setTimeout(() => (categoryPageRequest = null), 2000);
    categoryPageRequest.then(forget, forget);
  }
  return categoryPageRequest;
}

// GET /api/v1/magazines: paginated article list, optionally for one category slug
export async function getMagazines(params: { category?: string; author_id?: number; page?: number; per_page?: number; search?: string }): Promise<HomeMagazineArticle[]> {
  const json = await apiGet<{ data: { items: HomeMagazineArticle[] } }>("/api/v1/magazines", params);
  return json.data.items;
}

// POST /api/v1/magazines/{slug}/view: counts one read (the API ignores repeats for 6 hours)
export async function countArticleView(slug: string): Promise<{ id: number; views: number; counted: boolean }> {
  const json = await apiPost<{ data: { id: number; views: number; counted: boolean } }>(`/api/v1/magazines/${encodeURIComponent(slug)}/view`, {});
  return json.data;
}
