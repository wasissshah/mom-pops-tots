"use client";

import { useState } from "react";
import type { EventDetail } from "@/api/eventDetail";
import { formatSessionParts } from "@/lib/eventDate";
import { useShare } from "@/components/ui/ShareButtons";

const VISIBLE_DATES = 5; // show this many dates before the "show all" toggle

export default function Sidebar({ event }: { event: EventDetail }) {
  const { pricing, venue } = event;
  const [showAllDates, setShowAllDates] = useState(false);
  const extraDates = event.dates.length - VISIBLE_DATES;
  const dates = showAllDates ? event.dates : event.dates.slice(0, VISIBLE_DATES);

  const { icons: shareIcons, message: shareMsg } = useShare(event.title);

  return (
    <aside className="event-detail__aside">
      <div className="info-card">
        <span className={`tag${pricing.is_paid ? "" : " tag--green"}`}>{pricing.is_paid ? pricing.label : "Free to attend"}</span>
        <ul className="detail-list">
          <li>
            <img className="d-none" src="/assets/images/calendar2.svg" alt=""  />
            <div>
              {dates.map((d) => {
                // "Fri 11th Dec 2026" | "2:00 PM to 7:00 PM" in two columns
                const p = formatSessionParts(d.date, d.start, d.end);
                return (
                  <strong className="session-row" key={`${d.date}-${d.start}`}>
                    <span className="session-row__date">{p.weekday} {p.day}<sup>{p.suffix}</sup> {p.month} {p.year}</span>
                    <span className="session-row__time">{p.time}</span>
                  </strong>
                );
              })}
              {extraDates > 0 && (
                <button
                  type="button"
                  className={`dates-toggle${showAllDates ? " is-open" : ""}`}
                  aria-expanded={showAllDates}
                  onClick={() => setShowAllDates((v) => !v)}
                >
                  {showAllDates ? "Show less" : `Show all dates (+${extraDates} more)`}
                </button>
              )}
            </div>
          </li>
          <li>
            <img src="/assets/images/map.svg" alt="" />
            <div><strong>{venue.name}</strong><small>{venue.address}</small></div>
          </li>
        </ul>

        {event.registration_open === false ? (
          <button className="btn btn-primary" type="button" disabled>Registration closed</button>
        ) : (
            <div className="text-center"><a className="btn btn-primary" href="#register">Register now</a></div>
        )}
      </div>
      <div className="info-card">
        <h3 className="event-detail__share">Share Event</h3>
        <div className="d-flex gap-2">{shareIcons}</div>
        <p className="share-feedback" role="status" aria-live="polite">{shareMsg}</p>
      </div>
    </aside>
  );
}
