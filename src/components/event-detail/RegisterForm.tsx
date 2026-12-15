"use client";

import { useState, type FormEvent } from "react";
import SafeInput from "@/components/ui/SafeInput";
import BrandSelect from "@/components/ui/BrandSelect";
import PhoneField, { COUNTRIES } from "@/components/ui/PhoneField";
import { ApiError } from "@/api/client";
import type { EventActivity, EventDetail, EventSession } from "@/api/eventDetail";
import { getCities } from "@/api/cities";
import { registerForEvent } from "@/api/registration";
import { trackLead } from "@/components/layout/MetaPixel";
import { openModal } from "@/components/layout/ComingSoonModal";
import { useApi } from "@/hooks/useApi";
import { closedMessage } from "@/lib/closedEvents";
import { formatDayHeading, formatTimeShort, isSessionClosed } from "@/lib/eventDate";

type Props = { event: EventDetail };
type Status = { type: "success" | "error"; text: string } | null;

// name + age rows (children / adults) are kept as a list of ids so rows can be added and removed
let nextRowId = 2;
const newRow = () => nextRowId++;

type DayGroup = { activity: EventActivity; sessions: EventSession[] };

// Activities shown together under a venue title in "Choose your Activities", per day (YYYY-MM-DD).
// Titles must match the activity names from the API, or the start of them (case, dashes and apostrophes don't matter).
// Activities not listed here are shown below the venue groups as before.
const VENUE_GROUPS: Record<string, { title: string; max?: number; activities: string[] }[]> = {
  "2026-12-11": [
    {
      title: "Amphitheater",
      max: 4, // most activities a visitor can pick from this group (change here when needed)
      activities: [
        "BabyRiki – Educational Screening",
        "The Fixies",
        "Climate Kids",
        "Once Upon an Experiment With Dubai Schools Nad Al Sheeba",
        "Clean Teeth, Happy Smiles!",
        "Let's Breathe!",
        "Movies Under the Stars",
        "Brain Box",
      ],
    },
  ],
  "2026-12-12": [
    {
      title: "Amphitheater",
      max: 4, // most activities a visitor can pick from this group (change here when needed)
      activities: [
        "BabyRiki – Educational Screening",
        "Storytelling",
        "What's in My Tummy?",
        "Preparing for a Gentle Birth with Priscilla Ariany",
        "The Fixies",
        "Happy Parents = Happy Kids",
        "Clean Teeth, Happy Smiles!",
        "Climate Kids – The Great Waste Mystery with Jana and Zaki",
        "Let's Go to Sleep!",
        "Movies Under the Stars – Finnick 2",
        "Brain Box",
      ],
    },
  ],
};

// "BabyRiki – Educational Screening" and "babyriki - educational screening" count as the same name
const normTitle = (t: string) => t.toLowerCase().replace(/[‐-―−]/g, "-").replace(/[’‘`]/g, "'").replace(/\s+/g, " ").trim();

// exact name, or the start of a longer API title ("Climate Kids" matches "Climate Kids – The Great Waste Mystery…")
const sameActivity = (apiTitle: string, name: string) => {
  const t = normTitle(apiTitle), n = normTitle(name);
  return t === n || t.startsWith(`${n} `);
};

// Most slots a visitor can pick in one activity, per day (name matched like VENUE_GROUPS). Change here when needed.
const ACTIVITY_LIMITS: { name: string; max: number }[] = [
  { name: "Gymnastics with iGym", max: 2 },
  { name: "Kickboxing with iGym", max: 2 },
  { name: "Jiu-Jitsu with iGym", max: 2 },
];
const activityLimit = (title: string) => ACTIVITY_LIMITS.find((l) => sameActivity(title, l.name))?.max;

// one day's activities -> venue sections (in the order listed above), then the rest without a title
function groupByVenue(date: string, groups: DayGroup[]) {
  const venues = VENUE_GROUPS[date] ?? [];
  const used = new Set<DayGroup>();
  const sections: { title: string | null; max?: number; groups: DayGroup[] }[] = venues
      .map((v) => {
        const list = v.activities
            .map((name) => groups.find((g) => !used.has(g) && sameActivity(g.activity.title, name)))
            .filter((g): g is DayGroup => !!g);
        list.forEach((g) => used.add(g));
        return { title: v.title, max: v.max, groups: list };
      })
      .filter((sec) => sec.groups.length > 0);
  const rest = groups.filter((g) => !used.has(g));
  if (rest.length) sections.push({ title: null, groups: rest });
  return sections;
}



// activities -> one block per day, one group per activity (same layout as the design)
function groupByDay(activities: EventActivity[]) {
  const days = new Map<string, DayGroup[]>();
  activities.forEach((activity) =>
      activity.schedule.forEach((day) => {
        if (day.sessions.length === 0) return;
        days.set(day.date, [...(days.get(day.date) ?? []), { activity, sessions: day.sessions }]);
      }),
  );
  return [...days].sort((a, b) => a[0].localeCompare(b[0]));
}

// the API may send nested keys as children.0.name or children[0][name]
const normalizeKeys = (fields: Record<string, string>) =>
    Object.fromEntries(Object.entries(fields).map(([k, v]) => [k.replace(/\[(\w+)\]/g, ".$1"), v]));

// age fields accept digits only (also strips pasted letters)
const digitsOnly = (e: FormEvent<HTMLInputElement>) => {
  e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "");
};

const toAge = (value: FormDataEntryValue | null) => {
  const text = String(value ?? "").trim();
  return text === "" || Number.isNaN(Number(text)) ? null : Number(text);
};

export default function RegisterForm({ event }: Props) {
  const { registration, title, registration_open, external } = event;
  const activities = event.activities ?? [];
  const days = groupByDay(activities);
  const relationships = registration?.relationships ?? [];
  // global cities list (same API as the header); the event's own list is the fallback if it fails
  const { data: cityData } = useApi(getCities, "Cities (register form)", { localized: false });
  const cities = cityData?.length ? cityData : (registration?.cities ?? []);
  const limits = registration?.limits;
  // chosen sessions by session id; a venue group with `max` allows only that many (click a chosen one again to clear it)
  const [selected, setSelected] = useState<Record<number, boolean>>({});
  const [children, setChildren] = useState([1]);
  // the event's own city is preselected when it has just one; the phone country follows the chosen city
  const defaultCity = event.cities?.length === 1 ? String(event.cities[0].id) : "";
  const [cityId, setCityId] = useState(defaultCity);
  const [relationship, setRelationship] = useState("");
  const cityAddress = (cities.find((c) => String(c.id) === cityId) as { address?: string } | undefined)?.address;
  const cityCountry = cityAddress?.split(",").pop()?.trim().toLowerCase(); // "Dubai, United Arab Emirates" -> country name
  const countryCode = COUNTRIES.find((c) => c.name.toLowerCase() === cityCountry)?.code;
  const [phone, setPhone] = useState(""); // national number, digits only
  const [dial, setDial] = useState("+971"); // dial code chosen in the country dropdown
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>(null);

  const invalid = (key: string) => (errors[key] ? " is-invalid" : "");
  const fieldError = (key: string) => (errors[key] ? <div className="invalid-feedback d-block">{errors[key]}</div> : null);

  // errors that do not belong to a visible field are listed in the alert so nothing is lost
  const shown = /^(first_name|last_name|email|phone|city_id|relationship|website)$|^adults$|^children\.\d+\.(name|age)$|^sessions(\.|$)/;
  const otherErrors = Object.entries(errors).filter(([key]) => !shown.test(key));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? "").trim();

    if (!data.get("consent")) {
      setErrors({});
      setStatus({ type: "error", text: "Please accept the terms to continue." });
      return;
    }

    // chosen sessions in the shape the API expects: activity + date + start time
    const chosenSessions = activities.flatMap((activity) =>
        activity.schedule.flatMap((day) =>
            day.sessions
                .filter((session) => selected[session.id])
                .map((session) => ({ activity_id: activity.id, date: day.date, start: session.start })),
        ),
    );

    const rows = (ids: number[], prefix: string) =>
        ids.map((id) => ({ name: text(`${prefix}_name_${id}`), age: toAge(data.get(`${prefix}_age_${id}`)) }));

    setSending(true);
    setErrors({});
    setStatus(null);
    try {
      const result = await registerForEvent(event.id, {
        first_name: text("first_name"),
        last_name: text("last_name"),
        email: text("email"),
        phone: phone ? `${dial} ${phone}` : "",
        city_id: text("city_id") ? Number(text("city_id")) : null,
        relationship: text("relationship"),
        // empty rows are skipped, so an unused second child does not fail validation
        children: rows(children, "child").filter((c) => c.name || c.age !== null),
        adults: Number(text("adults")) || 0,
        sessions: chosenSessions,
        website: text("website"),
      });
      // success: show the thank-you popup (same modal as "Coming soon", with the WhatsApp button) instead of an alert
      openModal({
        eyebrow: "Registration",
        title: "Thank",
        titleAccent: "You!",
        lead: result.message ?? "Thank you! Your registration has been received.",
        text: "Join our WhatsApp Community and stay on top of all the latest events and updates.",
      });
      trackLead(); // Meta Pixel: registration sent
      form.reset();
      setPhone("");
      setCityId(defaultCity);
      setRelationship("");
      setChildren([1]);
      setSelected({});
    } catch (error) {
      console.log("[API] Event registration failed:", error);
      if (error instanceof ApiError) {
        if (error.status === 422) setErrors(normalizeKeys(error.fields));
        setStatus({ type: "error", text: error.message });
      } else {
        setStatus({ type: "error", text: "Something went wrong. Please try again." });
      }
    } finally {
      setSending(false);
    }
  }

  // picking a value in a dropdown removes its error message (hidden inputs don't fire onInput)
  const clearField = (key: string) => {
    if (errors[key]) setErrors(({ [key]: _removed, ...rest }) => rest);
  };

  // typing in a field removes its error message
  function clearError(e: FormEvent<HTMLFormElement>) {
    const target = e.target as HTMLInputElement;
    const key = target.name
        .replace(/^child_(name|age)_(\d+)$/, (_m, field, id) => `children.${children.indexOf(Number(id))}.${field}`);
    if (key && errors[key]) setErrors(({ [key]: _removed, ...rest }) => rest);
  }

  const personRows = (ids: number[], prefix: "child" | "adult", group: "children" | "adults", label: string, onRemove?: (id: number) => void) =>
      ids.map((id, i) => (
          <div className="row g-3 mt-0" key={id}>
            <div className="col-md-6">
              <label className="form-label" htmlFor={`${prefix}${id}`}>{label} {i + 1} Name</label>
              <SafeInput className={`form-control${invalid(`${group}.${i}.name`)}`} id={`${prefix}${id}`} name={`${prefix}_name_${id}`} type="text" />
              {fieldError(`${group}.${i}.name`)}
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor={`${prefix}age${id}`}>Age</label>
              <div className="register__row">
                <SafeInput className={`form-control${invalid(`${group}.${i}.age`)}`} id={`${prefix}age${id}`} name={`${prefix}_age_${id}`} type="text" inputMode="numeric" maxLength={3} onInput={digitsOnly} />
                {onRemove && i > 0 && (
                    <button className="register__remove" type="button" aria-label={`Remove ${label.toLowerCase()} ${i + 1}`} onClick={() => onRemove(id)}>
                      <img src="/assets/images/delete-btn.png" alt="" />
                    </button>
                )}
              </div>
              {fieldError(`${group}.${i}.age`)}
            </div>
          </div>
      ));

  if (registration_open === false) {
    return (
        <section className="register" id="register">
          <div className="container text-center">
            <span className="section-eyebrow d-block">Registration</span>
            <h2 className="section-title section-title--center">Registration is closed</h2>
            <p>
              {closedMessage(event.id)
                  ? closedMessage(event.id)
                  : registration?.closed_reason === "no_sessions_bookable"
                      ? `There are no sessions left to book for ${title}.`
                      : `Registration for ${title} is not open right now.`}
            </p>
          </div>
        </section>
    );
  }

  return (
      <section className="register" id="register">
        <div className="container">
          <div className="wrapper">
            <div className="text-center">
              <span className="section-eyebrow d-block">Registration</span>
              <h2 className="section-title section-title--center">Register for {title}</h2>
            </div>
            {external ? (
                <div className="text-center mt-4">
                  <a className="btn btn-primary external" href={external.url} target="_blank">
                    {external.button_text}
                  </a>
                </div>
            ) : (
                <form className="register__form form-brand" onSubmit={onSubmit} onInput={clearError} noValidate>
                  <div className="form-card">
                    <h3 className="form-card__title">Your Details</h3>
                    <p className="form-card__sub mb-4">Complete the registration form below.</p>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="firstName">First name</label>
                        <SafeInput className={`form-control${invalid("first_name")}`} id="firstName" name="first_name"
                                   type="text"/>
                        {fieldError("first_name")}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="lastName">Last name</label>
                        <SafeInput className={`form-control${invalid("last_name")}`} id="lastName" name="last_name"
                                   type="text"/>
                        {fieldError("last_name")}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="email">Email *</label>
                        <SafeInput className={`form-control${invalid("email")}`} id="email" name="email" type="email"/>
                        {fieldError("email")}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="phone">Phone Number *</label>
                        <PhoneField
                            className={`form-control${invalid("phone")}`}
                            id="phone"
                            name="phone"
                            placeholder="50 123 4567"
                            aria-label="Phone number"
                            value={phone}
                            onChange={setPhone}
                            countryCode={countryCode}
                            onCountryChange={(c) => setDial(c.dial)}
                        />
                        {fieldError("phone")}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="city">City</label>
                        {/* page-drawn dropdown: the native <select> list didn't open for some visitors */}
                        <BrandSelect className={`form-select${invalid("city_id")}`} id="city" name="city_id" value={cityId}
                                     options={cities.map((c) => ({ value: String(c.id), label: c.name }))}
                                     onChange={(v) => { setCityId(v); clearField("city_id"); }}/>
                        {fieldError("city_id")}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="role">Are you a?</label>
                        <BrandSelect className={`form-select${invalid("relationship")}`} id="role" name="relationship"
                                     value={relationship} options={relationships}
                                     onChange={(v) => { setRelationship(v); clearField("relationship"); }}/>
                        {fieldError("relationship")}
                      </div>
                    </div>

                    <div className="form-card__head">
                      <h3 className="form-card__title">Children&apos;s Details</h3>
                      <button className="btn btn-brand-outline" type="button"
                              disabled={!!limits && children.length >= limits.max_children}
                              onClick={() => setChildren((c) => [...c, newRow()])}>
                        + Add child
                      </button>
                    </div>
                    {personRows(children, "child", "children", "Child", (id) => setChildren((c) => c.filter((x) => x !== id)))}

                    <hr className="form-card__rule"/>
                    <div className="form-card__head form-card__head--flat">
                      <h3 className="form-card__title">Adult accompanying?</h3>
                    </div>
                    <div className="row g-3 mt-0">
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="adults">Number of adults</label>
                        <SafeInput
                            className={`form-control${invalid("adults")}`}
                            id="adults"
                            name="adults"
                            type="text"
                            inputMode="numeric"
                            maxLength={2}
                            onInput={digitsOnly}
                        />
                        {fieldError("adults")}
                      </div>
                    </div>
                  </div>

                  {days.map(([date, groups]) => {
                    return (
                        <div className="choose" key={date}>
                          <h3 className="choose__title">Choose your Activities - <span>{formatDayHeading(date)}</span></h3>
                          {groupByVenue(date, groups).map((section) => {
                            // a group with `max` (e.g. Amphitheater: 4): once that many are picked, its other slots are locked
                            const picked = section.groups.reduce((n, g) => n + g.sessions.filter((s) => selected[s.id]).length, 0);
                            const dayFull = !!section.max && picked >= section.max;
                            return (
                                <div className={`choose__section${section.title ? " choose__section--venue" : ""}`} key={section.title ?? "other"}>
                                  {section.title && <h4 className="choose__venue">{section.title}</h4>}
                                  {section.max && (
                                      <p className={`choose__limit${dayFull ? " is-full" : ""}`}>
                                        {dayFull
                                            ? `You've picked the maximum of ${section.max} ${section.title} activities. Untick one to choose another.`
                                            : `Choose up to ${section.max} ${section.title} activities (${picked}/${section.max} selected).`}
                                      </p>
                                  )}
                                  <div className="row g-4 mt-3 mt-lg-0">
                                    {section.groups.map(({activity, sessions}) => (
                                        // several slots: the activity takes the full row and its slots sit in 2 columns;
                                        // one slot: half a row as before
                                        <div className={activity.full_booked === true ? 'd-none' : '' + (sessions.length > 1 ? 'col-12' : 'col-md-6') + ' activity-'+activity.title.toLowerCase().replaceAll(" ", "")} key={activity.id}>
                                          <h4 className="choose__group">{activity.title}</h4>
                                          {activityLimit(activity.title) && (
                                              <p className={`choose__limit${sessions.filter((x) => selected[x.id]).length >= activityLimit(activity.title)! ? " is-full" : ""}`}>
                                                Choose up to {activityLimit(activity.title)} slots ({sessions.filter((x) => selected[x.id]).length}/{activityLimit(activity.title)} selected)
                                              </p>
                                          )}
                                          <div className={`choose__list${sessions.length > 1 ? " choose__list--grid" : ""}`}>
                                            {sessions.map((session) => {
                                              const text = session.description ? `${session.description}` : activity.title;
                                              if (isSessionClosed(session, date)) { // full, or already started and not bookable -> "Fully Booked"
                                                return (
                                                    <div className="choice choice--full" key={session.id}>
                                                      <span className="choice__text">{text}</span>
                                                      <time>{formatTimeShort(session.start)}</time>
                                                      <small>Fully Booked</small>
                                                    </div>
                                                );
                                              }
                                              const checked = !!selected[session.id];
                                              const actMax = activityLimit(activity.title);
                                              const actFull = !!actMax && sessions.filter((x) => selected[x.id]).length >= actMax;
                                              const locked = (dayFull || actFull) && !checked; // chosen ones stay clickable so they can be unticked
                                              return (
                                                  <label className={`choice${locked ? " choice--locked" : ""}`} key={session.id}>
                                                    <span className="choice__text">{text}</span>
                                                    {/* activities with several slots: how full this slot is ("3 of 10 booked"), in the middle */}
                                                    {sessions.length > 1 && session.booked_label && <span className="choice__booked">{session.booked_label}</span>}
                                                    <div>
                                                      <time>{formatTimeShort(session.start)}</time><time>{session.end ? ' - ': ''}{formatTimeShort(session.end)}</time>
                                                    </div>
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        name={`session_${session.id}`}
                                                        checked={checked}
                                                        disabled={locked}
                                                        onChange={() => setSelected((s) => ({...s, [session.id]: !checked}))}
                                                    />
                                                  </label>
                                              );
                                            })}
                                          </div>
                                        </div>
                                    ))}
                                  </div>
                                </div>
                            );
                          })}
                        </div>
                    );
                  })}
                  {Object.keys(errors).some((k) => k.startsWith("sessions")) && (
                      <div className="invalid-feedback d-block mb-3">
                        {Object.entries(errors).filter(([k]) => k.startsWith("sessions")).map(([, message]) => message).join(" ")}
                      </div>
                  )}

                  {/* honeypot: hidden from people, bots fill it and get rejected */}
                  <div aria-hidden style={{position: "absolute", left: "-9999px", height: 0, overflow: "hidden"}}>
                    <label htmlFor="regWebsite">Website</label>
                    <input id="regWebsite" name="website" type="text" tabIndex={-1} autoComplete="off"/>
                  </div>

                  <div className="form-check form-check--green">
                    <input className="form-check-input" type="checkbox" id="consent" name="consent" defaultChecked/>
                    <label className="form-check-label" htmlFor="consent">
                      I agree to receive information from Moms, Pops &amp; Tots and The PR Professionals related to
                      upcoming
                      events, parenting advice and other family resources. I understand that some of the activities may
                      not
                      be suitable for children under the age of 5 &amp; Parent are fully responsible for their children
                      throughout the course of the event. I understand that this information may be shared with the event
                      exhibitors and the event partners. Please note that photography and videography will be taking place
                      during the event. By attending, you acknowledge that you may appear in event coverage used for
                      promotional and marketing purposes.
                    </label>
                  </div>

                  {status && (
                      <div className={`alert alert-${status.type === "success" ? "success" : "danger"} mt-4 mb-0`}
                           role="alert">
                        {status.text}
                        {otherErrors.length > 0 && (
                            <ul className="mb-0 mt-2">
                              {otherErrors.map(([key, message]) => (
                                  <li key={key}>{message}</li>
                              ))}
                            </ul>
                        )}
                      </div>
                  )}


                  <div className="text-center mt-4">
                    <button className="btn btn-primary" type="submit" disabled={sending} aria-busy={sending}>
                      {sending ? "Submitting..." : "Submit"}
                    </button>
                  </div>


                </form>
            )}

          </div>
        </div>
      </section>
  );
}