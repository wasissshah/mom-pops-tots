"use client";

import { useState } from "react";
import Link from "next/link";
import DoodleSection from "@/components/ui/DoodleSection";
import Skeleton from "@/components/ui/Skeleton";
import Select2 from "@/components/ui/Select2";
import type { EventListItem, FeaturedEvent } from "@/data/home";
import { getHomeEvents, type HomeEvent } from "@/api/home";
import { getEvents, type PastEventItem } from "@/api/events";
import { useApi } from "@/hooks/useApi";
import EventsSkeleton from "@/components/skeletons/EventsSkeleton";
import { formatDay, formatTime, formatWeekdayMonth } from "@/lib/eventDate";

// events from the API carry their id so the buttons can open the right event
type WithId<T> = T & { id?: number };
const detailHref = (id?: number) => (id ? `/event-detail?id=${id}` : "/event-detail");

// finished events come with the events list; shown only when there are no upcoming events
const fetchPast = () => getEvents({ page: 1, per_page: 1 }).then((r) => r.pastEvents);
// past event -> same shape as an upcoming one, dated by the day it took place
const pastToEvent = (e: PastEventItem): HomeEvent => ({ ...e, next_date: e.last_date ?? "" });

// API event -> shape used by the featured card
function toFeatured(event: HomeEvent): WithId<FeaturedEvent> {
  const { weekday, monthYear } = formatWeekdayMonth(event.next_date);
  const first = event.dates[0];
  return {
    id: event.id,
    img: event.cover_image ?? "/assets/images/img1.jpg",
    day: formatDay(event.next_date),
    date: `${weekday}<br>${monthYear}`,
    title: event.title,
    text: event.excerpt,
    // start - end; either may be missing in the API, then only the one that exists is shown
    time: first ? [formatTime(first.start), formatTime(first.end)].filter(Boolean).join(" - ") : "",
    place: event.venue.name,
  };
}

// API event -> shape used by the list on the right
function toListItem(event: HomeEvent): WithId<EventListItem> {
  const { weekday, monthYear } = formatWeekdayMonth(event.next_date);
  return {
    id: event.id,
    img: event.cover_image ?? "/assets/images/img1.jpg",
    title: event.title,
    day: formatDay(event.next_date),
    date: `${weekday}\n${monthYear}`,
  };
}

export default function EventsSection() {
  const { data: section, loading: loadingUpcoming } = useApi(getHomeEvents, "Events");
  const { data: past, loading: loadingPast } = useApi(fetchPast, "Past events");
  const [reg, setReg] = useState<"" | "open" | "closed">(""); // first dropdown: registration status, "" = all
  const [typeId, setTypeId] = useState(""); // second dropdown: event type id, "" = all

  const events = section?.items ?? [];
  // type options come from the loaded events (with how many events use each), same as the events page
  const typeOptions = new Map<number, { name: string; count: number }>();
  events.forEach((e) => {
    e.types.forEach((t) => typeOptions.set(t.id, { name: t.name, count: (typeOptions.get(t.id)?.count ?? 0) + 1 }));
  });
  const types = [...typeOptions].sort((a, b) => a[1].name.localeCompare(b[1].name));

  const openCount = events.filter((e) => e.registration_open).length;
  const closedCount = events.length - openCount;

  // dropdown filters work on the events returned by the API
  const filtered = events.filter(
    (e) => (!reg || e.registration_open === (reg === "open")) && (!typeId || e.types.some((t) => String(t.id) === typeId)),
  );

  // upcoming events from the API; when there are none, the past events are shown with a "Past Event" label
  const hasApi = events.length > 0;
  const pastEvents = (past ?? []).map(pastToEvent);
  const showPast = !loadingUpcoming && !hasApi && pastEvents.length > 0;
  const loading = loadingUpcoming || (!hasApi && loadingPast);
  const shown = showPast ? pastEvents : filtered;
  const hasEvents = shown.length > 0;
  const featuredEvent: WithId<FeaturedEvent> | null = hasEvents ? toFeatured(shown[0]) : null; // first event = big card
  const eventListItems: WithId<EventListItem>[] = shown.slice(1).map(toListItem); // the rest = list
  const tagLabel = showPast ? "Past Event" : "Event";

  return (
    <DoodleSection className="events">
      <img className="doodle events__doodle events__doodle--clock" src="/assets/images/clock.svg" alt="" />
      <div className="container">
        <div className="text-center">
          <span className="section-eyebrow d-block">{showPast ? "Past" : "Upcoming"}</span>
          <h2 className="section-title section-title--center">Events &amp; Exhibitions</h2>
        </div>
        {(loading || hasApi) && (
        <div className="events__filters">
          {loading ? (
            <>
              <Skeleton width="14rem" height="3rem" radius="1rem" />
              <Skeleton width="14rem" height="3rem" radius="1rem" />
            </>
          ) : (
            <>
              <Select2
                key={`reg-${events.length}`}
                className="select-outline"
                data-placeholder="Select Type"
                aria-label="Registration status"
                defaultValue=""
                onValueChange={(v) => setReg(v === "open" || v === "closed" ? v : "")}
              >
                <option />
                {hasApi ? (
                  <>
                    <option value="all">All events</option>
                    <option value="open">Registration Open ({openCount})</option>
                    <option value="closed">Registration Closed ({closedCount})</option>
                  </>
                ) : (
                  <>
                    <option>Registration Open</option>
                    <option>Registration Closed</option>
                  </>
                )}
              </Select2>
              <Select2
                key={`filter-${types.length}`}
                className="select-outline select-outline--filter"
                data-placeholder="Filter"
                aria-label="Filter"
                defaultValue=""
                onValueChange={(v) => setTypeId(v === "all" ? "" : v)}
              >
                <option />
                {hasApi ? (
                  <>
                    <option value="all">All</option>
                    {types.map(([id, t]) => (
                      <option value={id} key={id}>{t.name} ({t.count})</option>
                    ))}
                  </>
                ) : (
                  <>
                    <option>This week</option>
                    <option>This month</option>
                  </>
                )}
              </Select2>
            </>
          )}
        </div>
        )}

        {loading ? (
          <EventsSkeleton />
        ) : !featuredEvent ? (
          <p className="text-center py-5 events__empty">
            {hasApi ? "No events match this filter." : "There are no upcoming events right now. Please check back soon!"}
          </p>
        ) : (
        <div className="row">
          <div className="col-lg-6">
            <article className="event-feature">
              <div className="event-feature__card">
                <div className="event-feature__photo">
                  <img src={featuredEvent.img} alt="" />
                  <span className="tag">{tagLabel}</span>
                </div>
                <div className="event-feature__bar">
                  <div className="event-date">
                    <strong>{featuredEvent.day}</strong>
                    <span dangerouslySetInnerHTML={{ __html: featuredEvent.date }} />
                  </div>
                  {showPast ? (
                    <Link className="btn btn-primary" href={detailHref(featuredEvent.id)}>View Event</Link>
                  ) : (
                    <Link className="btn btn-primary" href={`${detailHref(featuredEvent.id)}#register`}>RSVP Now</Link>
                  )}
                </div>
              </div>
              <h3 className="event-feature__title">{featuredEvent.title}</h3>
              <p className="event-feature__text">{featuredEvent.text}</p>
              <hr className="divider-gradient" />
              <ul className="event-feature__meta">
                {featuredEvent.time && <li><img src="/assets/images/clock-icon.svg" alt="" width={16} height={16} /> {featuredEvent.time}</li>}
                <li><img src="/assets/images/pin-icon.svg" alt="" width={16} height={16} /> {featuredEvent.place}</li>
              </ul>
            </article>
          </div>
          <div className="col-lg-6">
            <div className="events__list">
              {eventListItems.map((item, i) => (
                  <Link className="event-item" href={detailHref(item.id)} key={i}>
                    <div className="event-item__thumb"><img src={item.img} alt="" /><span className="tag">{tagLabel}</span></div>
                    <div className="event-item__body">
                      <h4 className="event-item__title">{item.title}</h4>
                      <hr className="divider-gradient" />
                      <div className="event-item__foot">
                        <div className="event-date">
                          <strong>{item.day}</strong>
                          <span>
                          {item.date.split("\n").map((line, li, arr) => (
                              <div key={li}>
                                {line}
                                {li < arr.length - 1 && <br />}
                              </div>
                          ))}
                        </span>
                        </div>
                        <span className="link-arrow">Explore <img src="/assets/images/arrow-line-dark.svg" alt="" /></span>
                      </div>
                    </div>
                  </Link>
              ))}
            </div>
          </div>
        </div>
        )}

        <div className="text-center mt-3 mt-md-4">
          <Link className="btn btn-primary btn-primary--green" href="/event">View all events</Link>
        </div>
      </div>
    </DoodleSection>
  );
}
