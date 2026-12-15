"use client";

import Link from "next/link";
import type { Settings } from "react-slick";
import CardsCarousel from "@/components/ui/CardsCarousel";
import DoodleSection from "@/components/ui/DoodleSection";
import MagazineSkeleton from "@/components/skeletons/MagazineSkeleton";
import { magazineFeatured, magazineMore } from "@/data/home";
import type { MagazineCard } from "@/data/home";
import { getHomeMagazine, type HomeMagazineArticle } from "@/api/home";
import { formatReadTime } from "@/lib/magazine";
import { useApi } from "@/hooks/useApi";

// cards carry a link and a category so API articles open their own page
type Card = MagazineCard & { href: string; category: string; meta: string };

const toCard = (a: HomeMagazineArticle): Card => ({
  img: a.cover_image?.url ?? "/assets/images/hero1.jpg",
  title: a.title,
  text: a.summary ?? "",
  href: `/e-magazine/detail?slug=${encodeURIComponent(a.slug)}`,
  category: a.categories[0]?.name ?? "News",
  // reading_time when the API sends it, otherwise the number the API gives (views) shown as "min read"
  meta: formatReadTime(a.reading_time ?? a.views),
});

const toStatic = (c: MagazineCard): Card => ({ ...c, href: "/e-magazine/detail", category: "News", meta: "5 min read" });

const settings: Settings = {
  slidesToShow: 4,
  infinite: false,
  responsive: [
    { breakpoint: 1400, settings: { slidesToShow: 3, slidesToScroll: 3 } },
    { breakpoint: 992, settings: { slidesToShow: 2, slidesToScroll: 2 } },
    { breakpoint: 767, settings: { slidesToShow: 1, slidesToScroll: 1 } },
  ],
};

export default function Magazine() {
  const { data: section, loading } = useApi(getHomeMagazine, "Magazine");

  // API articles when loaded (first 2 = featured, the rest = slider); on failure fall back to the static design
  const articles = section?.items ?? [];
  const hasApi = articles.length > 0;
  const featured: Card[] = hasApi ? articles.slice(0, 2).map(toCard) : magazineFeatured.map(toStatic);
  const more: Card[] = hasApi ? articles.slice(2).map(toCard) : magazineMore.map(toStatic);

  return (
    <DoodleSection className="magazine">
      <img className="doodle magazine__doodle magazine__doodle--paper" src="/assets/images/paper-green.svg" alt="" />
      <img className="doodle magazine__doodle magazine__doodle--camera" src="/assets/images/camera.svg" alt="" />
      <img className="doodle magazine__doodle magazine__doodle--globe" src="/assets/images/globe.svg" alt="" />
      <div className="container">
        <div className="text-center">
          <span className="section-eyebrow d-block">E-Magazine</span>
          <h2 className="section-title section-title--center">Stay Informed and be Inspired</h2>
        </div>

        {loading ? (
          <MagazineSkeleton />
        ) : (
        <>
        <p className="magazine__label">Featured articles</p>
        <div className="row g-4 mb-5 pb-2 pb-lg-4">
          {featured.map((item, i) => (
            <div className={i === 1 ? "d-none d-lg-flex col-lg-6" : "col-lg-6"} key={i}>
              <article className="magazine__featured">
                <img className="article-img article-img--pink" src={item.img} alt="" />
                <div className="magazine__body">
                  <div className="article-meta"><span>{item.category}</span>{item.meta && <span>{item.meta}</span>}</div>
                  <h3 className="article-title text-truncate-l2">{item.title}</h3>
                  <p className="article-text">{item.text}</p>
                  <hr className="divider-gradient" />
                  <Link className="link-arrow" href={item.href}>Read more <img src="/assets/images/arrow-line-dark.svg" alt="" /></Link>
                </div>
              </article>
            </div>
          ))}
        </div>
        <p className="magazine__label">More articles</p>
        <CardsCarousel
          autoplay
          settings={settings}
          slideCount={more.length}
          sliderClassName="magazine__slider"
          dotsClassName="magazine__dots"
          prevClassName="magazine__prev"
          nextClassName="magazine__next"
        >
          {more.map((item, i) => (
            <div className="magazine__slide" key={i}>
              <Link className="card-v1" href={item.href}>
                <img className="article-img" src={item.img} alt="" />
                <div className="card-body">
                  <div className="article-meta"><span>{item.category}</span>{item.meta && <span>{item.meta}</span>}</div>
                  <h3 className="article-title">{item.title}</h3>
                  <p className="article-text">{item.text}</p>
                  <hr className="divider-gradient" />
                  <span className="link-arrow">Read more <img src="/assets/images/arrow-line-dark.svg" alt="" /></span>
                </div>
              </Link>
            </div>
          ))}
        </CardsCarousel>
        </>
        )}

        <div className="text-center mt-3 mt-md-4">
          <Link className="btn btn-primary btn-primary--green" href="/e-magazine">View all articles</Link>
        </div>
      </div>
    </DoodleSection>
  );
}
