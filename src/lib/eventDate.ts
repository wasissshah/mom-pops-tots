// Small helpers to turn API dates ("2026-12-04", "15:00") into the strings the design uses.
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-12-04" -> "04"
export const formatDay = (isoDate: string) => isoDate.slice(8, 10);

// "2026-12-04" -> { weekday: "Fri", monthYear: "Dec 26" }
export function formatWeekdayMonth(isoDate: string) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  return {
    weekday: WEEKDAYS[d.getUTCDay()],
    monthYear: `${MONTHS[d.getUTCMonth()]} ${isoDate.slice(2, 4)}`,
  };
}

// "15:00" -> "03:00 PM"; empty when the API sends no time (null / "")
export function formatTime(time24?: string | null) {
  if (!time24) return "";
  const [h, m] = time24.split(":").map(Number);
  if (Number.isNaN(h)) return "";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(hour12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-12-04" -> "Dec"
export const formatMonthShort = (isoDate: string) => MONTHS_SHORT[Number(isoDate.slice(5, 7)) - 1];

// first and last date of an event -> "04 - 06" (or just "04" for a single day)
export function formatDayRange(dates: { date: string }[], fallbackDate: string) {
  const first = dates[0]?.date ?? fallbackDate;
  const last = dates[dates.length - 1]?.date ?? first;
  return first === last ? formatDay(first) : `${formatDay(first)} - ${formatDay(last)}`;
}

const WEEKDAYS_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// "2026-10-18" -> "Sunday, 18 October 2026"
export function formatLongDate(isoDate: string) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  return `${WEEKDAYS_LONG[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS_LONG[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

// ("2026-08-21", "14:00", "17:00") -> "Thu, Aug 21 - 2:00 PM to 5:00 PM"
export function formatSession(date: string, start: string, end: string) {
  const { weekday } = formatWeekdayMonth(date);
  const t = (v: string) => formatTime(v).replace(/^0/, "");
  const day = `${weekday}, ${formatMonthShort(date)} ${Number(date.slice(8, 10))}`;
  return end ? `${day} - ${t(start)} to ${t(end)}` : `${day} - ${t(start)}`;
}

const noZero = (v?: string | null) => formatTime(v).replace(/^0/, "");

// ("14:00", "17:30") -> "2:00 PM – 5:30 PM"
export const formatTimeRange = (start: string, end: string) => (end ? `${noZero(start)} – ${noZero(end)}` : noZero(start));

// ("15:00", "21:30") -> "6h 30m"  (empty when there is no end time)
export function formatDuration(start: string, end: string) {
  if (!start || !end) return "";
  const mins = (v: string) => Number(v.slice(0, 2)) * 60 + Number(v.slice(3, 5));
  const total = mins(end) - mins(start);
  if (total <= 0) return "";
  const h = Math.floor(total / 60);
  const m = total % 60;
  return [h ? `${h}h` : "", m ? `${m}m` : ""].filter(Boolean).join(" ");
}

// "2026-12-04" -> "Fri, Dec 4"
export function formatDayLabel(isoDate: string) {
  return `${formatWeekdayMonth(isoDate).weekday}, ${formatMonthShort(isoDate)} ${Number(isoDate.slice(8, 10))}`;
}

// "15:00" -> "3:00pm"
export const formatTimeShort = (time24: string) => noZero(time24).replace(" ", "").toLowerCase();

// "2026-12-04" -> "Friday, 4 December"
export const formatDayHeading = (isoDate: string) => formatLongDate(isoDate).replace(/ \d{4}$/, "");

// 1 -> "st", 2 -> "nd", 3 -> "rd", 11/12/13 -> "th", 21 -> "st" ...
export function ordinalSuffix(day: number) {
  if (day % 100 >= 11 && day % 100 <= 13) return "th";
  return ({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[day % 10] ?? "th";
}

// ("2026-12-11", "14:00", "19:00") ->
//   { weekday: "Fri", day: 11, suffix: "th", month: "Dec", year: "2026", time: "2:00 PM to 7:00 PM" }
// (rendered as "Fri 11<sup>th</sup> Dec 2026" + "2:00 PM to 7:00 PM")
export function formatSessionParts(date: string, start: string, end: string) {
  const day = Number(date.slice(8, 10));
  return {
    weekday: formatWeekdayMonth(date).weekday,
    day,
    suffix: ordinalSuffix(day),
    month: formatMonthShort(date),
    year: date.slice(0, 4),
    time: end ? `${noZero(start)} to ${noZero(end)}` : noZero(start),
  };
}

// Event times from the API are Dubai local time (UTC+4). True once that time on that date has passed.
export function timePassed(date: string, time?: string | null) {
  if (!date || !time) return false;
  const at = new Date(`${date}T${time.slice(0, 5)}:00+04:00`).getTime();
  return !Number.isNaN(at) && at <= Date.now();
}

// Slot can't be picked: full / no places left, or already over and the API marks it not bookable.
// "Over" = past its end time; a session without an end time is over once it has started.
// (e.g. Bike Rides 09:00–21:00 stays open until 9 PM). Upcoming slots ignore `bookable` for now.
export function isSessionClosed(
  s: { is_full: boolean; places_left: number | null; bookable: boolean; start: string; end?: string | null },
  date: string,
) {
  return s.is_full || s.places_left === 0 || (!s.bookable && timePassed(date, s.end || s.start));
}
