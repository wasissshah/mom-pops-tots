"use client";

import type { Settings } from "react-slick";
import CardsCarousel from "@/components/ui/CardsCarousel";
import DoodleSection from "@/components/ui/DoodleSection";
import CardsSkeleton from "@/components/skeletons/CardsSkeleton";
import EventCard, { toEventCard } from "@/components/event/EventCard";
import { getEvents } from "@/api/events";
import { useApi } from "@/hooks/useApi";

const COUNT = 4;
const fetchEvents = () => getEvents({ page: 1, per_page: COUNT + 1 }); // one extra, the current event is dropped

const settings: Settings = {
  slidesToShow: 4,
  infinite: false,
  responsive: [
    { breakpoint: 992, settings: { slidesToShow: 2, slidesToScroll: 2 } },
    { breakpoint: 767, settings: { slidesToShow: 1, slidesToScroll: 1 } },
  ],
};

// "You might also like" row: other events as card-v2 cards; hidden when there are none
export default function RelatedEvents({ currentId }: { currentId?: number }) {
  const { data, loading, error } = useApi(fetchEvents, "Related events", { localized: false });

  const events = (data?.items ?? []).filter((e) => e.id !== currentId).slice(0, COUNT);
  // no other events from the API (or the request failed): hide the whole section, no sample cards
  if (!loading && (error || events.length === 0)) return null;
  const cards = events.map(toEventCard);

  return (
    <DoodleSection className="event-related mb-5">
      <div className="container py-lg-5">
          <div className="text-center">
              <span className="section-eyebrow d-block">Related Events</span>
              <h2 className="section-title section-title--center">You Might Also Like</h2>
          </div>
        {loading ? (
          <CardsSkeleton />
        ) : (
          <CardsCarousel
            autoplay={false}
            settings={settings}
            slideCount={cards.length}
            sliderClassName="event-related__slider"
            dotsClassName="event-related__dots"
            prevClassName="event-related__prev"
            nextClassName="event-related__next"
          >
            {cards.map((item, i) => (
              <div className="event-related__slide" key={item.id ?? i}>
                <EventCard item={item} />
              </div>
            ))}
          </CardsCarousel>
        )}
      </div>
    </DoodleSection>
  );
}
