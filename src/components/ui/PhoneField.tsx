"use client";

import { useEffect, useRef, useState } from "react";
import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import SafeInput from "@/components/ui/SafeInput";

type Country = { code: string; name: string; dial: string };

const flagSrc = (code: string) => `/assets/flags/${code}.svg`;

// GCC first, then every other country A-Z (names from the browser, dial codes from libphonenumber-js)
const GCC = ["AE", "SA", "QA", "KW", "BH", "OM"];
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
const allCountries: Country[] = getCountries()
  .map((code) => ({ code, name: regionNames.of(code) ?? code, dial: `+${getCountryCallingCode(code)}` }))
  .filter((c) => c.name !== c.code);
export const COUNTRIES: Country[] = [
  ...GCC.map((code) => allCountries.find((c) => c.code === code)!),
  ...allCountries.filter((c) => !GCC.includes(c.code)).sort((x, y) => x.name.localeCompare(y.name)),
];

type PhoneFieldProps = {
  value: string; // national number, digits only
  onChange: (digits: string) => void;
  onCountryChange?: (country: Country) => void;
  placeholder?: string;
  maxLength?: number;
  className?: string; // class of the input (keeps the page's own input design)
  id?: string;
  name?: string;
  countryCode?: string; // ISO code (e.g. "AE"): selects that country whenever it changes, the user can still change it
  "aria-label"?: string;
};

// Phone input with a country dropdown (flag + dial code) inside the field.
// The input keeps its own styling; only the left padding makes room for the selector.
export default function PhoneField({
  value,
  onChange,
  onCountryChange,
  placeholder = "5X XXX XXXX",
  maxLength = 12,
  className = "form-control",
  id,
  name,
  countryCode,
  "aria-label": ariaLabel = "Phone number",
}: PhoneFieldProps) {
  const [country, setCountry] = useState<Country>(COUNTRIES.find((c) => c.code === countryCode) ?? COUNTRIES[0]);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);

  // follow the countryCode prop (e.g. the country of the chosen city)
  const onCountryChangeRef = useRef(onCountryChange);
  useEffect(() => {
    onCountryChangeRef.current = onCountryChange;
  }, [onCountryChange]);
  useEffect(() => {
    const next = COUNTRIES.find((c) => c.code === countryCode);
    if (!next) return;
    setCountry(next);
    onCountryChangeRef.current?.(next);
  }, [countryCode]);

  // close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (c: Country) => {
    setCountry(c);
    setOpen(false);
    setSearch("");
    onCountryChange?.(c);
  };

  return (
    <div className="phone-field" ref={rootRef}>
      <SafeInput
        className={className}
        id={id}
        name={name}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        maxLength={maxLength}
        placeholder={placeholder}
        aria-label={`${ariaLabel} (${country.dial})`}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
      />
      <button
        type="button"
        className="phone-field__toggle"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country: ${country.name} ${country.dial}`}
        onClick={() => setOpen((o) => !o)}
      >
        <img className="phone-field__flag" src={flagSrc(country.code)} alt="" />
        <span className="phone-field__dial">{country.dial}</span>
        <svg className="phone-field__caret" viewBox="0 0 10 6" aria-hidden="true">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="phone-field__panel">
          <input
            className="phone-field__search"
            type="text"
            placeholder="Search country or code"
            aria-label="Search country"
            autoFocus
            data-lpignore="true"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && e.preventDefault()} // inside a form: Enter must not submit it
          />
          <ul className="phone-field__list" role="listbox" aria-label="Select country">
            {COUNTRIES.filter((c) => {
              const q = search.trim().toLowerCase();
              return !q || c.name.toLowerCase().includes(q) || c.dial.includes(q) || c.code.toLowerCase() === q;
            }).map((c) => (
              <li key={c.code} role="option" aria-selected={c.code === country.code}>
                <button type="button" className={c.code === country.code ? "is-active" : ""} onClick={() => pick(c)}>
                  <img className="phone-field__flag" src={flagSrc(c.code)} alt="" loading="lazy" />
                  <span className="phone-field__name">{c.name}</span>
                  <span className="phone-field__code">{c.dial}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
