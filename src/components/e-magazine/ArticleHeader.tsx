// Eyebrow + title of the article page; sits at the top of the article's left column (the ad starts beside it)
export default function ArticleHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
    return (
        <div className="emag-article-head text-center">
            <span className="emag-article-head__eyebrow">{eyebrow}</span>
            <h1 className="section-title section-title--center emag-article-head__title">{title}</h1>
        </div>
    );
}
