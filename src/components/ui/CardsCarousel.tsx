"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import SlickSlider from "react-slick";
import type { Settings } from "react-slick";
import { computeDotCount } from "@/lib/slider";

type CardsCarouselProps = {
  settings: Settings;
  slideCount: number;
  children: ReactNode;
  sliderClassName?: string;
  controlsVariant?: string;
  dotsClassName?: string;
  prevClassName: string;
  nextClassName: string;
  middleContent?: ReactNode;
  autoplay?: boolean; // on by default: moves on by itself and goes back to the first slide at the end (hover does not pause it)
  autoplaySpeed?: number;
};

export default function CardsCarousel({
  settings,
  slideCount,
  children,
  sliderClassName,
  controlsVariant = "slider-controls--yellow",
  dotsClassName,
  prevClassName,
  nextClassName,
  middleContent,
  autoplay = true,
  autoplaySpeed = 3000,
}: CardsCarouselProps) {
  const sliderRef = useRef<SlickSlider>(null);
  const [current, setCurrent] = useState(0);

  // react-slick 0.31 only applies `responsive` settings after the screen size CHANGES, so a page opened
  // on a phone would keep the desktop settings. Work out the matching breakpoint here instead.
  const [width, setWidth] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { responsive, ...baseSettings } = settings;
  const match =
    width === null
      ? undefined
      : [...(responsive ?? [])].sort((a, b) => a.breakpoint - b.breakpoint).find((r) => width <= r.breakpoint);
  const activeSettings: Settings =
    match && typeof match.settings === "object" ? { ...baseSettings, ...match.settings } : baseSettings;

  const slidesToShow = activeSettings.slidesToShow ?? 1;
  const slidesToScroll = activeSettings.slidesToScroll ?? 1;
  const dotCount = computeDotCount(slideCount, slidesToShow, slidesToScroll, activeSettings.infinite);
  const activeDot = Math.min(dotCount - 1, Math.round(current / slidesToScroll));

  useEffect(() => {
    if (!autoplay || dotCount < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (activeDot >= dotCount - 1) sliderRef.current?.slickGoTo(0);
      else sliderRef.current?.slickNext();
    }, autoplaySpeed);
    return () => clearInterval(id);
  }, [autoplay, dotCount, activeDot, autoplaySpeed]);

  return (
    <>
      <div className={sliderClassName}>
        <SlickSlider
          key={`${slidesToShow}-${slidesToScroll}`}
          ref={sliderRef}
          {...activeSettings}
          arrows={false}
          dots={false}
          beforeChange={(_, next) => setCurrent(next)}
        >
          {children}
        </SlickSlider>
      </div>

      <div className={`slider-controls ${controlsVariant}`}>
        <button
          className={`slider-arrow ${prevClassName}`}
          type="button"
          aria-label="Previous"
          onClick={() => sliderRef.current?.slickPrev()}
        >
          <img src="/assets/images/arrow-prev.svg" alt="" />
        </button>

        <div className={dotsClassName}>
          <ul className="slick-dots">
            {Array.from({ length: dotCount }).map((_, i) => (
              <li key={i} className={i === activeDot ? "slick-active" : ""}>
                <button
                  type="button"
                  onClick={() => sliderRef.current?.slickGoTo(i * slidesToScroll)}
                >
                  {i + 1}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {middleContent}

        <button
          className={`slider-arrow ${nextClassName}`}
          type="button"
          aria-label="Next"
          onClick={() => sliderRef.current?.slickNext()}
        >
          <img src="/assets/images/arrow-next.svg" alt="" />
        </button>
      </div>
    </>
  );
}
