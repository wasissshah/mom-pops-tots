"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cities as staticCities, drawerNavLinks, mainNavLinks } from "@/data/navigation";
import { getCities } from "@/api/cities";
import { getLanguages } from "@/api/languages";
import { useApi } from "@/hooks/useApi";
import { setLang, useLang } from "@/lib/locale";
import DropdownSkeleton from "@/components/skeletons/DropdownSkeleton";

// Hidden for now, kept for later: set to true to show them again in the header
const SHOW_ACCESSIBILITY = false; // accessibility icon button
const SHOW_LANGUAGE = false; // EN / AR language dropdown

// true when `href` is the page being viewed (or one of its sub pages);
// event detail pages count as "Events", article/author/category pages as "E-Magazine"
function isActiveLink(pathname: string, href: string) {
  if (!href.startsWith("/")) return false; // "#coming-soon" links are never active
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`) || pathname.startsWith(`${href}-`);
}

// Close the mobile drawer (Next <Link> navigates client-side, so Bootstrap never closes it by itself)
const closeDrawer = () => {
  document.querySelector<HTMLElement>("#mainMenu.show [data-bs-dismiss='offcanvas']")?.click();
};

export default function SiteHeader() {
  const pathname = usePathname() ?? "";
  const [city, setCity] = useState("Dubai");
  const { data: cityData, loading: citiesLoading } = useApi(getCities, "Cities", { localized: false });
  const { data: languageData, loading: languagesLoading } = useApi(getLanguages, "Languages", { localized: false });

  // API lists when loaded; on failure (error is logged by useApi) fall back to the static lists
  const cities = cityData?.length ? cityData.map((c) => c.name) : staticCities;
  const lang = useLang(); // global choice, shared by every page and API call (src/lib/locale.ts)
  const languages = languageData?.length ? languageData.map((l) => l.code) : ["en", "ar"];
  const currentLang = (lang ?? "en").toUpperCase();

  // every few seconds (random 3-7s) one of the Register / Login buttons shakes to draw the eye
  const actionsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timer = setTimeout(() => {
        const buttons = Array.from(actionsRef.current?.querySelectorAll<HTMLButtonElement>(".dropdown-toggle") ?? []);
        // leave a button alone while its menu is open or the mouse is on it
        const idle = buttons.filter((b) => b.getAttribute("aria-expanded") !== "true" && !b.matches(":hover"));
        const pick = idle[Math.floor(Math.random() * idle.length)];
        if (pick) {
          pick.classList.remove("btn-shake");
          void pick.offsetWidth; // restart the animation if it is still running
          pick.classList.add("btn-shake");
          pick.addEventListener("animationend", () => pick.classList.remove("btn-shake"), { once: true });
        }
        schedule();
      }, 3000 + Math.random() * 4000);
    };
    schedule();
    return () => clearTimeout(timer);
  }, []);

  return (
      <>
        <header className="site-header position-fixed w-100 bg-white z-3">
          <div className="container">
            <div className="header-top">
              <div className="header-left">
                <button
                    className="btn-blob"
                    type="button"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#mainMenu"
                    aria-controls="mainMenu"
                    aria-label="Open menu"
                >
                  <img src="/assets/images/menu-icon.svg" alt="" width={36} height={36} />
                </button>
                <div className="header-city d-none d-md-block">
                  <span className="field-label" id="cityLabel">Explore your city</span>
                  <div className="dropdown select-brand">
                    <button
                        className="select-brand__btn"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        aria-labelledby="cityLabel"
                    >
                      <span className="select-brand__label">{city}</span>
                    </button>
                    <ul className="dropdown-menu dropdown-menu-brand">
                      {citiesLoading ? <DropdownSkeleton rows={5} /> : cities.map((c) => (
                          <li key={c}>
                            <a
                                className="dropdown-item"
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setCity(c);
                                }}
                            >
                              {c}
                            </a>
                          </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <Link className="header-logo" href="/">
                <img src="/assets/images/logo.gif" alt="Moms Pops Tots" />
              </Link>

              <div className="header-right">
                <div className="header-actions d-none d-md-flex gap-3" ref={actionsRef}>
                  <div className="dropdown">
                    <button className="btn btn-brand-outline dropdown-toggle dropdown-toggle-brand" type="button" data-bs-toggle="dropdown" aria-expanded="false">Register</button>
                    <ul className="dropdown-menu dropdown-menu-brand">
                      <li><a className="dropdown-item" href="#coming-soon">Register as Exhibitor</a></li>
                      <li><a className="dropdown-item dropdown-item-green" href="#coming-soon">Register as User</a></li>
                    </ul>
                  </div>
                  <div className="dropdown">
                    <button className="btn btn-brand-outline dropdown-toggle dropdown-toggle-brand" type="button" data-bs-toggle="dropdown" aria-expanded="false">Login</button>
                    <ul className="dropdown-menu dropdown-menu-brand">
                      <li><a className="dropdown-item" href="#coming-soon">Login as Exhibitor</a></li>
                      <li><a className="dropdown-item dropdown-item-green" href="#coming-soon">Login as User</a></li>
                    </ul>
                  </div>
                </div>

                <button className="icon-btn divider-start" type="button" aria-label="Search">
                  <img src="/assets/images/search-icon.svg" alt="" width={22} height={22} />
                </button>
                <button className="icon-btn icon-btn--dot divider-start" type="button" aria-label="Notifications">
                  <img src="/assets/images/bell-icon.svg" alt="" width={20} height={22} />
                </button>
                {SHOW_ACCESSIBILITY && (
                <button className="icon-btn divider-start d-none d-md-inline-flex" type="button" aria-label="Accessibility">
                  <img src="/assets/images/cycle-icon.svg" alt="" width={19} height={22} />
                </button>
                )}
                {SHOW_LANGUAGE && (
                <div className="dropdown divider-start d-none d-md-block">
                  <button className="icon-btn dropdown-toggle dropdown-toggle-brand pe-0" type="button" data-bs-toggle="dropdown" aria-expanded="false">{currentLang}</button>
                  <ul className="dropdown-menu dropdown-menu-brand dropdown-menu-end">
                    {languagesLoading ? <DropdownSkeleton rows={3} /> : languages.map((l) => (
                        <li key={l}>
                          <a
                              className="dropdown-item"
                              href="#"
                              onClick={(e) => {
                                e.preventDefault();
                                setLang(l);
                              }}
                          >
                            {l.toUpperCase()}
                          </a>
                        </li>
                    ))}
                  </ul>
                </div>
                )}
              </div>
            </div>
          </div>

          <nav className="header-bottom d-none d-md-block" aria-label="Main navigation">
            <div className="container">
              <ul className="nav justify-content-center">
                {mainNavLinks.map((link) => (
                    <li className="nav-item" key={link.label}>
                      <Link
                        className={`nav-link${isActiveLink(pathname, link.href) ? " active" : ""}`}
                        href={link.href}
                        aria-current={isActiveLink(pathname, link.href) ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    </li>
                ))}
              </ul>
            </div>
          </nav>
        </header>

        <div className="offcanvas offcanvas-start drawer-menu" tabIndex={-1} id="mainMenu" aria-label="Site menu">
          <div className="offcanvas-header">
            <button className="btn-blob" type="button" data-bs-dismiss="offcanvas" aria-label="Close menu">
              <img src="/assets/images/close-icon.svg" alt="" width={36} height={36} />
            </button>
          </div>
          <div className="offcanvas-body">
            <ul className="nav flex-column drawer-nav">
              {drawerNavLinks.map((link) => (
                  <li className="nav-item" key={link.label}>
                    <Link
                      className={`nav-link${isActiveLink(pathname, link.href) ? " active" : ""}`}
                      href={link.href}
                      aria-current={isActiveLink(pathname, link.href) ? "page" : undefined}
                      onClick={closeDrawer}
                    >
                      {link.label}
                    </Link>
                  </li>
              ))}
            </ul>

            <hr className="divider-gradient" />

            <ul className="nav flex-column drawer-nav">
              <li className="nav-item"><a className="nav-link" href="#coming-soon">Login</a></li>
              <li className="nav-item"><a className="nav-link" href="#coming-soon">Register</a></li>
            </ul>

            <hr className="divider-gradient" />

            <div className="d-flex gap-3">
              <a className="social-pebble social-pebble--pink" href="#" aria-label="Instagram"><img src="/assets/images/social-instagram.svg" alt="" width={20} height={20} /></a>
              <a className="social-pebble social-pebble--blue" href="#" aria-label="Facebook"><img src="/assets/images/social-facebook.svg" alt="" width={20} height={20} /></a>
              <a className="social-pebble social-pebble--green" href="#" aria-label="Twitter"><img src="/assets/images/social-twitter.svg" alt="" width={20} height={20} /></a>
            </div>
          </div>
        </div>
      </>
  );
}