import type { EventActivity, EventDetail, EventSession } from "@/api/eventDetail";
import { hasHtml, sanitizeHtml } from "@/lib/html";
import { formatLongDate, formatSessionParts, isSessionClosed } from "@/lib/eventDate";
import DoodleSection from "@/components/ui/DoodleSection";

type DayActivity = { activity: EventActivity; sessions: EventSession[] };

// event.activities -> one group per day (oldest first), each with the activities that have sessions that day
function groupByDay(activities: EventActivity[]) {
  const days = new Map<string, DayActivity[]>();
  activities.forEach((activity) =>
    activity.schedule.forEach((day) => {
      if (day.sessions.length === 0) return;
      days.set(day.date, [...(days.get(day.date) ?? []), { activity, sessions: day.sessions }]);
    }),
  );
  return [...days].sort((a, b) => a[0].localeCompare(b[0]));
}



// Activities listed per day: "Friday, 11 December 2026" heading, then that day's activities with their slots.
export default function Activities({ event }: { event: EventDetail }) {
  const days = groupByDay(event.activities ?? []);
  if (days.length === 0) return null;

  return (
    <DoodleSection className="event-detail__block activity_block">
      <img className="doodle community__doodle community__doodle--clock" src="/assets/images/clock.svg" alt="" />
      <div className="text-center"><h2 className="section-title section-title--center">Activities</h2></div>
      {days.map(([date, items]) => (
        <div className="activity-day" key={date}>
          <h3 className="activity-day__title">{formatLongDate(date)}</h3>
          {items.map(({ activity, sessions }, i) => (
            <div key={activity.id} className={activity.full_booked === true ? 'd-none' : ''}>
              <div className="activity">
                <h4 className="activity__title">{activity.title}</h4>
                {activity.description && (hasHtml(activity.description)
                  ? <div className="activity__text activity__text--html" dangerouslySetInnerHTML={{ __html: sanitizeHtml(activity.description) }} />
                  : <p className="activity__text">{activity.description}</p>)}
                <p className="activity__meta">
                  {activity.instructor?.name && <>Speaker: <strong>{activity.instructor.name}</strong> </>}
                  {activity.duration && <>Duration: <strong>{activity.duration}</strong></>}
                </p>
                <span className="activity__label">Available Slots</span>
                <div className="d-flex flex-wrap gap-1">
                  {sessions.map((session) => {
                    const full = isSessionClosed(session, date); // full, or already started and not bookable
                    // "Sat 12th Dec" | "12:00 PM" (start time only, no year). No end passed -> only the start is shown
                    const p = formatSessionParts(date, session.start, "");
                    return (
                      <div key={session.id}>
                        {/* click a slot -> scroll down to the registration form (section#register) */}
                        <a href="#register" className={`slot${full ? " slot--full" : ""}`}>
                          <span className="slot__date">{p.weekday} {p.day}<sup>{p.suffix}</sup> {p.month}</span>
                          <span className="slot__time">{p.time}</span>
                          {full && <small className="slot__note">Fully Booked</small>}
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
              {i < items.length - 1 && <hr className="divider-gradient" />}
            </div>
          ))}
        </div>
      ))}
    </DoodleSection>
  );
}
