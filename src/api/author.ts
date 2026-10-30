// E-Magazine author API.
// There is no author endpoint yet: the profile comes with the article (GET /api/v1/magazines/{slug} ->
// author_profile) and the author's articles come from the list (GET /api/v1/magazines?author_id=).
// When a separate author API exists, change ONLY getAuthor() below; the pages keep using the same shape.
import { getMagazineArticle, getMagazines, type ArticleSocial } from "./emagazine";
import type { HomeMagazineArticle } from "./home";

export type Author = {
  id: number;
  slug: string;
  name: string;
  tag_line: string | null;
  description: string | null;
  photo: string | null;
  location: string | null;
  socials: ArticleSocial[];
  // the article the visitor came from (breadcrumb link back)
  fromArticle?: { slug: string; title: string };
  // related reading shown on the author page (today: the related list of the article the visitor came from)
  related: HomeMagazineArticle[];
};

// `articleSlug` is only needed while the profile is read from the article endpoint
export async function getAuthor(authorId: number, articleSlug: string): Promise<Author> {
  const { article, related } = await getMagazineArticle(articleSlug);
  const profile = article.author_profile;
  if (!profile || profile.id !== authorId) throw new Error(`Author ${authorId} not found on article ${articleSlug}`);
  return {
    id: profile.id,
    slug: profile.slug,
    name: profile.name,
    tag_line: profile.tag_line,
    description: profile.description,
    photo: profile.photo,
    location: profile.location?.name ?? null,
    socials: profile.socials,
    fromArticle: { slug: article.slug, title: article.title },
    related,
  };
}

// every article written by this author
export const getAuthorArticles = (authorId: number): Promise<HomeMagazineArticle[]> =>
  getMagazines({ author_id: authorId, per_page: 50 });
