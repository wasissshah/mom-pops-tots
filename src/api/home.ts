// Home page API — GET /api/v1/home
// One request returns every home section (banners, events, ...). Components pick
// their own section; requests made at the same time share one network call.
import { apiGet } from "./client";
import { getLang } from "@/lib/locale";
import type { EventItem } from "./events";

type HomeParams = { city?: number; lang?: string };

// ---------- types ----------
export type BannerMedia = {
  kind: "image" | "video";
  url: string;
  type: string;
  width: number | null; // null for video
  height: number | null;
};

export type BannerDoodle = { url: string; width: number; height: number };

export type HomeBanner = {
  id: number;
  title: string;
  subtitle: string | null;
  description: string | null;
  doodles: (BannerDoodle | null)[]; // always two slots, each an image or null
  media: BannerMedia | null;
  button?: BannerButton | null; // null when "Show a button" is switched off in the admin
};

// call-to-action under a hero banner, set per banner in the admin
export type BannerButton = { text: string; url: string };

export type HomeEvent = EventItem;

export type HomeAd = {
  id: number;
  title: string;
  subtitle: string | null;
  url: string;
  order: number;
  logo: string | { url: string } | null; // may be a plain url or an object with url
  media: { kind: string; url: string } | null; // banner background
  mobile_media?: { kind: string; url: string } | null; // optional mobile banner background
  media_files?: AdMediaFile[]; // several images → shown as a slider (desktop)
  mobile_files?: AdMediaFile[]; // same for under 768px
};

export type AdMediaFile = { kind: string; url: string; type?: string; width?: number; height?: number; alt?: string | null };

export type EventType = { id: number; name: string; description: string };
export type EventTag = { id: number; name: string; count: number };

// The whole "events" section: items + filter lists for the two dropdowns + API path of the full list
export type HomeEventsSection = {
  items: HomeEvent[];
  filters: { types: EventType[]; tags: EventTag[] };
  more: string; // "/api/v1/events"
};

export type HomeMagazineArticle = {
  id: number;
  slug: string;
  title: string;
  summary: string | null;
  cover_image: { url: string; width: number; height: number } | null;
  author: { id: number; slug: string; name: string; tag_line: string | null; photo: string | null } | null;
  categories: { id: number; name: string; slug: string }[];
  tags: string[];
  published_at: string | null;
  updated_at: string | null;
  views: number;
  reading_time?: number | null; // minutes; the article detail sends it, list endpoints may not
};

// The whole "magazine" section: articles + category filter list + API path of the full list
export type HomeMagazineSection = {
  items: HomeMagazineArticle[];
  filters: { categories: { id: number; name: string; slug: string }[] };
  more: string; // "/api/v1/magazines"
};

type HomeSection = { key: string; items: unknown[]; [extra: string]: unknown };
type HomeResponse = { data: { sections: HomeSection[]; ads?: HomeAd[] } };

// ---------- shared request ----------
const inFlight = new Map<string, Promise<HomeResponse>>();

function getHome(params?: HomeParams): Promise<HomeResponse> {
  const key = JSON.stringify(params ?? {}) + (getLang() ?? ""); // a language change must not reuse the old request
  let request = inFlight.get(key);
  if (!request) {
    request = apiGet<HomeResponse>("/api/v1/home", params);
    inFlight.set(key, request);
    // forget it shortly after it settles so later visits fetch fresh data
    const forget = () => setTimeout(() => inFlight.delete(key), 2000);
    request.then(forget, forget);
  }
  return request;
}

async function getSection<T>(sectionKey: string, params?: HomeParams): Promise<T[]> {
  const json = await getHome(params);
  const section = json.data.sections.find((s) => s.key === sectionKey);
  return (section?.items ?? []) as T[];
}

async function getFullSection<T>(sectionKey: string, params?: HomeParams): Promise<T | null> {
  const json = await getHome(params);
  return (json.data.sections.find((s) => s.key === sectionKey) as T | undefined) ?? null;
}

// ---------- public functions ----------
export const getHomeBanners = (params?: HomeParams) => getSection<HomeBanner>("banners", params);
export const getHomeEvents = (params?: HomeParams) => getFullSection<HomeEventsSection>("events", params);

export const getHomeMagazine = (params?: HomeParams) => getFullSection<HomeMagazineSection>("magazine", params);

// Advertising banners (top-level "ads" of the home response), lowest `order` first
export async function getHomeAds(params?: HomeParams): Promise<HomeAd[]> {
  const json = await getHome(params);
  return [...(json.data.ads ?? [])].sort((a, b) => a.order - b.order);
}
