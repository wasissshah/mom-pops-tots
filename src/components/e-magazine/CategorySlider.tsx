import type { CSSProperties } from "react";
import type { Settings } from "react-slick";
import CardsCarousel from "@/components/ui/CardsCarousel";
import DoodleSection from "@/components/ui/DoodleSection";
import ArticleCard from "@/components/e-magazine/ArticleCard";
import type { Article } from "@/data/eMagazine";

type CategorySliderProps = {
    title: string;
    items: Article[];
    eyebrow?: string;
    doodle?: { src: string; side: "left" | "right"; width?: number };
    ctaLabel?: string;
    slug?: string; // category slug, becomes the modifier class emag-section--<slug>
};

const settings: Settings = {
    slidesToShow: 4,
    infinite: false,
    responsive: [
        { breakpoint: 1400, settings: { slidesToShow: 3, slidesToScroll: 3 } },
        { breakpoint: 992, settings: { slidesToShow: 2, slidesToScroll: 2 } },
        { breakpoint: 767, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
};

// One "E-Magazine / <category>" row: title, 4 article cards in a slider and a View more button
export default function CategorySlider({ title, items, eyebrow = "E-Magazine", doodle, ctaLabel = "View more", slug }: CategorySliderProps) {
    return (
        <DoodleSection id={slug ? `category-${slug}` : undefined} className={`emag-section${slug ? ` emag-section--${slug}` : ""}`}>
            {doodle && (
                <img className={`doodle emag-section__doodle emag-section__doodle--${doodle.side}`} src={doodle.src} alt="" style={doodle.width ? ({ "--doodle-w": `${doodle.width}px` } as CSSProperties) : undefined} />
            )}
            <div className="container">
                <div className="text-center">
                    <span className="section-eyebrow d-block">{eyebrow}</span>
                    <h2 className="section-title section-title--center">{title}</h2>
                </div>

                <CardsCarousel
                    settings={settings}
                    slideCount={items.length}
                    sliderClassName="emag-section__slider"
                    dotsClassName="emag-section__dots"
                    prevClassName="emag-section__prev"
                    nextClassName="emag-section__next"
                >
                    {items.map((article, i) => (
                        <div className="emag-section__slide" key={i}>
                            <ArticleCard article={article} />
                        </div>
                    ))}
                </CardsCarousel>

                <div className="text-center mt-3 mt-md-4">
                    <a className="btn btn-primary btn-primary--green" href="/e-magazine/category">{ctaLabel}</a>
                </div>
            </div>
        </DoodleSection>
    );
}