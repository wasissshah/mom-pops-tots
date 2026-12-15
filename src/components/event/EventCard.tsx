import Link from "next/link";
import type { CardV2 } from "@/data/home";
import type { EventItem } from "@/api/events";
import { formatDayRange, formatMonthShort } from "@/lib/eventDate";

export type EventCardData = CardV2 & { id?: number; month: string };

const detailHref = (id?: number) => (id ? `/event-detail?id=${id}` : "/event-detail");

// API event -> shape used by the card
export function toEventCard(e: EventItem): EventCardData {
  return {
    id: e.id,
    img: e.cover_image ?? "/assets/images/img1.jpg",
    status: e.registration_open ? "Registration open" : "Registration closed",
    date: formatDayRange(e.dates, e.next_date),
    month: formatMonthShort(e.next_date),
    cat: e.types.map((t) => t.name).join(", "),
    title: e.title,
    text: e.excerpt,
    place: [e.venue.name, e.cities[0]?.name].filter(Boolean).join(", "),
  };
}

// Event card (card-v2) shared by the events page and the "You might also like" row of the detail page
export default function EventCard({ item }: { item: EventCardData }) {
  return (
    <Link className="card-v2" href={detailHref(item.id)}>
      <div className="card-v2__media">
        <img src={item.img} alt="" />
        <span className="tag tag--green card-v2__status text-truncate">{item.status}</span>
        <span className="card-v2__date"><strong>{item.date}</strong><small>{item.month}</small></span>
      </div>
      <span className="card-v2__cat text-truncate">{item.cat}</span>
      <h3 className="card-v2__title">{item.title}</h3>
      <p className="card-v2__text">{item.text}</p>
      <p className="card-v2__place text-truncate"><svg><use href="#i-pin" /></svg> {item.place}</p>
    </Link>
  );
}
