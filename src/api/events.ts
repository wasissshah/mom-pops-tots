// Events API — GET /api/v1/events?page=1&per_page=12&city=&lang=
import { apiGet } from "./client";
import { getLang } from "@/lib/locale";

export type EventItem = {
  id: number;
  title: string;
  excerpt: string;
  registration_open: boolean;
  is_featured?: boolean;
  pricing: { is_paid: boolean; price: number | null; currency: string | null; label: string };
  venue: { name: string; address: string; latitude: number | null; longitude: number | null };
  next_date: string; // "2026-12-04"
  dates: { date: string; start: string; end: string }[];
  date_count: number;
  cities: { id: number; name: string }[];
  languages: { id: number; name: string; code: string }[];
  types: { id: number; name: string }[];
  tags: string[];
  cover_image: string | null;
  qr: { svg: string; png: string; target: string; colour: string } | null;
  images: { url: string; width: number; height: number }[];
  external: { url: string; button_text: string}
};

export type Pagination = {
  page: number;
  per_page: number;
  count: number;
  total: number;
  total_pages: number;
  has_more: boolean;
  next_page: number | null;
};

// A finished event. Same fields as EventItem, but it has no upcoming date, so `dates` can be empty and
// `next_date` is null; `last_date` is the day it took place.
export type PastEventItem = Omit<EventItem, "next_date"> & { next_date: string | null; last_date: string | null; is_past: boolean };

// One response carries the page of events (`items`) and the finished ones (`past_events`)
export type EventsPage = { items: EventItem[]; pagination: Pagination; pastEvents: PastEventItem[] };

type EventsParams = { page?: number; per_page?: number; city?: number; lang?: string };
type EventsResponse = { data: { items: EventItem[]; past_events?: PastEventItem[] }; meta: { pagination: Pagination } };

// Featured Events and Recent Events ask for the same page at the same time, so they share one request.
const inFlight = new Map<string, Promise<EventsPage>>();

export function getEvents(params?: EventsParams): Promise<EventsPage> {
  const key = JSON.stringify(params ?? {}) + (getLang() ?? ""); // a language change must not reuse the old request
  let request = inFlight.get(key);
  if (!request) {
    request = apiGet<EventsResponse>("/api/v1/events", params).then((json) => ({
      items: json.data.items,
      pagination: json.meta.pagination,
      pastEvents: json.data.past_events ?? [],
    }));
    inFlight.set(key, request);
    // forget it shortly after it settles so later visits fetch fresh data
    const forget = () => setTimeout(() => inFlight.delete(key), 2000);
    request.then(forget, forget);
  }
  return request;
}