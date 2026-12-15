"use client";

import { useEffect, useRef, useState } from "react";

type Option = { value: string; label: string };

type Props = {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  name: string; // sent with the form through a hidden input, like a normal <select>
  id?: string; // goes on the button, so <label htmlFor> still focuses it
  className?: string; // e.g. "form-select is-invalid" – keeps the page's own field design
  placeholder?: string;
};

// Dropdown drawn by the page itself (same panel look as the phone country picker) instead of the
// browser's native <select> list, which would not open for some visitors on the registration form.
export default function BrandSelect({ options, value, onChange, name, id, className = "form-select", placeholder = "" }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1); // option highlighted with the arrow keys
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const current = options.find((o) => o.value === value);

  // close on outside click
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // keep the highlighted option in view while using the arrow keys
  useEffect(() => {
    if (open && active >= 0) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const toggle = () => {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen((o) => !o);
  };

  const pick = (o: Option) => {
    onChange(o.value);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { setOpen(false); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) { toggle(); return; }
      setActive((i) => Math.min(options.length - 1, Math.max(0, i + (e.key === "ArrowDown" ? 1 : -1))));
    } else if ((e.key === "Enter" || e.key === " ") && open && options[active]) {
      e.preventDefault(); // inside a form: Enter must not submit it
      pick(options[active]);
    }
  };

  return (
    <div className="brand-select" ref={rootRef}>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        id={id}
        className={`${className} brand-select__toggle`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={toggle}
        onKeyDown={onKeyDown}
      >
        <span className={current ? "" : "brand-select__placeholder"}>{current?.label ?? placeholder}</span>
      </button>

      {open && (
        <div className="phone-field__panel">
          <ul className="phone-field__list" role="listbox" ref={listRef}>
            {options.map((o, i) => (
              <li key={o.value} role="option" aria-selected={o.value === value}>
                <button
                  type="button"
                  tabIndex={-1}
                  className={o.value === value || i === active ? "is-active" : ""}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => pick(o)}
                >
                  <span className="phone-field__name">{o.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
