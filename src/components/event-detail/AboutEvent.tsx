import type { EventDetail } from "@/api/eventDetail";
import { hasHtml, sanitizeHtml } from "@/lib/html";

export default function AboutEvent({ event }: { event: EventDetail }) {
  const text = event.description || event.excerpt || "";
  const isHtml = hasHtml(text);
  const paragraphs = isHtml ? [] : text.split(/\n+/).map((p) => p.trim()).filter(Boolean);
  return (
    <section className="event-detail__block">
      <div className="text-center"><h2 className="section-title section-title--center">About this event</h2></div>
      {isHtml ? (
        // the API sends rich text (<p>, <strong>, …) – render it as HTML
        <div className="event-detail__text event-detail__text--html" dangerouslySetInnerHTML={{ __html: sanitizeHtml(text) }} />
      ) : (
        paragraphs.map((p, i) => (
          <p className="event-detail__text" key={i}>{p}</p>
        ))
      )}
    </section>
  );
}
