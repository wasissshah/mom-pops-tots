"use client";

import { useState } from "react";
import DoodleSection from "@/components/ui/DoodleSection";
import Select2 from "@/components/ui/Select2";
import Skeleton from "@/components/ui/Skeleton";
import CardsSkeleton from "@/components/skeletons/CardsSkeleton";
import EventCard, { toEventCard, type EventCardData } from "@/components/event/EventCard";
import { getEvents, type EventItem } from "@/api/events";
import { useApi } from "@/hooks/useApi";

const PER_PAGE = 12;
const fetchFirstPage = () => getEvents({ page: 1, per_page: PER_PAGE }); // stable fn for useApi

export default function FeaturedEvents() {
  const { data, loading } = useApi(fetchFirstPage, "Events page");
  const [reg, setReg] = useState<"" | "open" | "closed">(""); // first dropdown: registration status, "" = all
  const [typeId, setTypeId] = useState(""); // second dropdown: event type id, "" = all
  const [more, setMore] = useState<{ items: EventItem[]; page: number; hasMore: boolean } | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);

  const events = [...(data?.items ?? []), ...(more?.items ?? [])];
  const hasMore = more ? more.hasMore : (data?.pagination.has_more ?? false);
  const nextPage = (more?.page ?? 1) + 1;

  // dropdown options come from the loaded events (with how many events use each)
  const typeOptions = new Map<number, { name: string; count: number }>();
  events.forEach((e) => {
    e.types.forEach((t) => typeOptions.set(t.id, { name: t.name, count: (typeOptions.get(t.id)?.count ?? 0) + 1 }));
  });
  const types = [...typeOptions].sort((a, b) => a[1].name.localeCompare(b[1].name));

  const openCount = events.filter((e) => e.registration_open).length;
  const closedCount = events.length - openCount;

  const filtered = events.filter(
    (e) => (!reg || e.registration_open === (reg === "open")) && (!typeId || e.types.some((t) => String(t.id) === typeId)),
  );

  // only real events from the API; no events (or the request failed) -> "no events" message, no dummy cards
  const hasApi = events.length > 0;
  const cards: EventCardData[] = filtered.map(toEventCard);

  async function loadMore() {
    setLoadingMore(true);
    try {
      const page = await getEvents({ page: nextPage, per_page: PER_PAGE });
      setMore({ items: [...(more?.items ?? []), ...page.items], page: nextPage, hasMore: page.pagination.has_more });
    } catch (err) {
      console.log("[API] Events load more failed:", err);
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <DoodleSection className="events">
      <img className="doodle events__doodle events__doodle--clock" src="/assets/images/clock.svg" alt="" />
      <img className="doodle events__doodle events__doodle--bulb" src="/assets/images/bulb.svg" alt="" />
      <div className="container">
        <div className="text-center">
          <span className="section-eyebrow d-block">Upcoming Events</span>
          <h2 className="section-title section-title--center">Featured Events</h2>
        </div>
        {(loading || hasApi) && (
        <div className="events__filters">
          {loading ? (
            <>
              <Skeleton width="190px" height="40px" radius="1rem" />
              <Skeleton width="190px" height="40px" radius="1rem" />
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
          <CardsSkeleton />
        ) : !hasApi ? (
          <p className="text-center py-5 events__empty">There are no upcoming events right now. Please check back soon!</p>
        ) : cards.length === 0 ? (
          <p className="text-center py-5 events__empty">No events match this filter.</p>
        ) : (
          <div className="thumbnails thumbnails--grid">
            {cards.map((item, i) => (
              <EventCard item={item} key={item.id ?? i} />
            ))}
          </div>
        )}

        {hasMore && (
          <div className="text-center mt-3 mt-md-4">
            <button className="btn btn-primary btn-primary--green" type="button" onClick={loadMore} disabled={loadingMore}>
              {loadingMore ? "Loading..." : "View all events"}
            </button>
          </div>
        )}
      </div>
    </DoodleSection>
  );
}
