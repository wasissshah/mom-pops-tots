import type { Article, Tone } from "@/data/eMagazine";

// the base .tag is cream (yellow tone); green and pink have their own modifier
const tagTone: Record<Tone, string> = { yellow: "", green: " tag--green", pink: " tag--pink" };

function UserIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-3.6 3.6-6 8-6s8 2.4 8 6" />
        </svg>
    );
}

function EyeIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    );
}

// Magazine article card, built on the existing card-v2 styles
export default function ArticleCard({ article }: { article: Article }) {
    return (
        <a className={`card-v2 card-v2--article card-v2--${article.tone}`} href={article.href ?? "/e-magazine/detail"}>
            <div className="card-v2__media">
                <img src={article.img} alt="" />
                <div className="card-v2__chips">
                    <span className={`tag${tagTone[article.tone]}`}>{article.category}</span>
                    {/*<span className="tag tag--white">{article.date}</span>*/}
                </div>
            </div>
            <div className="card-v2__meta">
                {/*<span><UserIcon /><strong>{article.author}</strong></span>*/}
                {article.readTime && <span><EyeIcon />{article.readTime}</span>}
            </div>
            <h3 className="card-v2__title">{article.title}</h3>
            <p className="card-v2__text">{article.text}</p>
            <span className="link-arrow">Read more <img src="/assets/images/arrow-line-dark.svg" alt="" /></span>
        </a>
    );
}