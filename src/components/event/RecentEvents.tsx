"use client";

import type { Settings } from "react-slick";
import CardsCarousel from "@/components/ui/CardsCarousel";
import DoodleSection from "@/components/ui/DoodleSection";
import CardsSkeleton from "@/components/skeletons/CardsSkeleton";
import EventCard, { type EventCardData } from "@/components/event/EventCard";
import { getEvents, type PastEventItem } from "@/api/events";
import { formatDay, formatMonthShort } from "@/lib/eventDate";
import { useApi } from "@/hooks/useApi";

const PER_PAGE = 12; // same request as Featured Events (src/components/event/FeaturedEvents.tsx), so it is only sent once
const PER_ROW = 4; // up to 4 events sit in a grid, more than 4 become a slider
const fetchEvents = () => getEvents({ page: 1, per_page: PER_PAGE }); // stable fn for useApi

const settings: Settings = {
    slidesToShow: PER_ROW,
    infinite: false,
    responsive: [
        { breakpoint: 992, settings: { slidesToShow: 2, slidesToScroll: 2 } },
        { breakpoint: 767, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
};

// A finished event has no upcoming date, so the card shows the day it took place (last_date)
function toPastCard(e: PastEventItem): EventCardData {
    const day = e.dates[0]?.date ?? e.last_date ?? e.next_date;
    return {
        id: e.id,
        img: e.cover_image ?? "/assets/images/img1.jpg",
        status: "Past event",
        date: day ? formatDay(day) : "",
        month: day ? formatMonthShort(day) : "",
        cat: e.types.map((t) => t.name).join(", "),
        title: e.title,
        text: e.excerpt,
        place: [e.venue.name, e.cities[0]?.name].filter(Boolean).join(", "),
    };
}

// "Recent Events": finished events from the API, shown with the same card-v2 cards as Featured Events.
// 4 or fewer -> grid, more than 4 -> slider. Nothing is shown when there are none or the request fails.
export default function RecentEvents() {
    const { data, loading } = useApi(fetchEvents, "Recent events");
    const cards = (data?.pastEvents ?? []).map(toPastCard);

    if (!loading && cards.length === 0) return null;

    return (
        <DoodleSection className="events events--recent">
            <div className="container">
                <div className="text-center">
                    <span className="section-eyebrow d-block">Past Events</span>
                    <h2 className="section-title section-title--center">Recent Events</h2>
                </div>

                {loading ? (
                    <CardsSkeleton count={PER_ROW} />
                ) : cards.length <= PER_ROW ? (
                    <div className="thumbnails thumbnails--grid">
                        {cards.map((item, i) => (
                            <EventCard item={item} key={item.id ?? i} />
                        ))}
                    </div>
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