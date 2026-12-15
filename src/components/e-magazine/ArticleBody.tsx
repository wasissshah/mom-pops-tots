import Link from "next/link";
import DoodleSection from "@/components/ui/DoodleSection";
import ArticleHeader from "@/components/e-magazine/ArticleHeader";
import ArticleSideAd from "@/components/e-magazine/ArticleSideAd";
import ArticleShare from "@/components/e-magazine/ArticleShare";
import { articleDetail } from "@/data/eMagazineDetail";
import type { MagazineArticleDetail } from "@/api/emagazine";
import type { HomeAd } from "@/api/home";
import { formatArticleDate } from "@/lib/magazine";

// `article` comes from the API; without it the static design content is shown
export default function ArticleBody({ article, eyebrow, ads }: { article?: MagazineArticleDetail; eyebrow?: string; ads?: HomeAd[] }) {
    const { blocks } = articleDetail;
    const title = article?.title ?? articleDetail.title;
    const image = article ? (article.cover_image?.url ?? "/assets/images/hero1.jpg") : articleDetail.image;
    const authorName = article ? (article.author?.name ?? "MPT") : articleDetail.author.name;
    const avatar = article?.author?.photo ?? articleDetail.author.avatar;
    const date = article ? formatArticleDate(article.published_at ?? article.updated_at) : articleDetail.date;
    const tags = article ? article.tags : articleDetail.tags;
    const authorHref = article?.author ? `/e-magazine/author?id=${article.author.id}&article=${encodeURIComponent(article.slug)}` : "/e-magazine/author";

    return (
        <DoodleSection className="emag-article">
            <img className="doodle emag-article__doodle emag-article__doodle--camera" src="/assets/images/camera-green.svg" alt="" />
            <img className="doodle emag-article__doodle emag-article__doodle--clock" src="/assets/images/clock.svg" alt="" />
            <div className="container">
                <div className="emag-article__layout row">
                    <div className="col-lg-9">
                        <div className="emag-article__main">
                            <ArticleHeader eyebrow={eyebrow ?? articleDetail.eyebrow} title={title} />
                            <img className="emag-article__cover" src={image} alt={title} />

                            <div className="emag-article__bar">
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb">
                                        <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                                        <li className="breadcrumb-item"><Link href="/e-magazine">E-Magazine</Link></li>
                                        <li className="breadcrumb-item active" aria-current="page">{title}</li>
                                    </ol>
                                </nav>
                                <ArticleShare title={title} />
                            </div>

                            <Link className="emag-article__author" href={authorHref}>
                                <div className="pebble-img pebble-img--pink emag-article__avatar"><img src={avatar} alt={authorName} /></div>
                                <div>
                                    <span className="emag-article__label">Author</span>
                                    <strong className="emag-article__name">{authorName}</strong>
                                    <span className="emag-article__date">Published on: {date}</span>
                                </div>
                            </Link>

                            {article ? (
                                <div className="emag-article__content emag-article__content--html" dangerouslySetInnerHTML={{ __html: article.body_html }} />
                            ) : (
                                <div className="emag-article__content">
                                    {blocks.map((block, i) => {
                                        if (block.type === "heading") return <h3 key={i}>{block.text}</h3>;
                                        if (block.type === "paragraph") return <p key={i}>{block.text}</p>;
                                        if (block.type === "image") return <img key={i} className="emag-article__img" src={block.src} alt={block.alt ?? ""} />;
                                        return (
                                            <ul key={i} className="emag-article__list">
                                                {block.items.map((item, j) => (
                                                    <li key={j}>
                                                        {item.lead && <strong>{item.lead} </strong>}
                                                        {item.text}
                                                    </li>
                                                ))}
                                            </ul>
                                        );
                                    })}
                                </div>
                            )}

                            <div className="emag-article__tags">
                                {tags.map((tag) => (
                                    <Link key={tag} className="tag" href="/e-magazine/category">{tag}</Link>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 text-end">
                        <ArticleSideAd ads={article ? (ads ?? []) : undefined} />
                    </div>
                </div>
            </div>
        </DoodleSection>
    );
}