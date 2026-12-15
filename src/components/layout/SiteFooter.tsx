"use client";

import { useState } from "react";
import Link from "next/link";
import { footerColumns } from "@/data/navigation";
import SafeInput from "@/components/ui/SafeInput";
import { useBackToTop } from "@/hooks/useBackToTop";

// Newsletter sign-up ("Get valuable updates & insights") is hidden for now, kept for later: set to true to show it
const SHOW_NEWSLETTER = false;

export default function SiteFooter() {
  const { visible, scrollToTop } = useBackToTop();
  const [openCol, setOpenCol] = useState<number | null>(null); // accordion column on phones (below 768px)

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-lg-2">
            <img className="footer-logo" src="/assets/images/logo.gif" alt="Moms Pops Tots" />
            <p className="footer-tagline">Connecting Families, Enriching Lives.</p>
            <p className="footer-about d-none">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
            </p>
          </div>
          {footerColumns.map((col, i) => (
            <div className="col-12 col-md-6 col-lg footer-col" key={i}>
              <h5 className="footer-title">
                <button
                  className="footer-toggle"
                  type="button"
                  aria-expanded={openCol === i}
                  onClick={() => setOpenCol(openCol === i ? null : i)}
                >
                  {col.title}
                  <span className="footer-toggle__icon" aria-hidden="true" />
                </button>
              </h5>
              <ul className={`nav flex-column footer-nav${openCol === i ? " is-open" : ""}`}>
                {col.links.map((link) => (
                  <li className="nav-item" key={link.label}>
                    {link.href.startsWith("/") ? (
                      <Link className="nav-link" href={link.href}>{link.label}</Link>
                    ) : (
                      <a className="nav-link" href={link.href}>{link.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="row mt-5">
          {SHOW_NEWSLETTER && (
          <div className="col-lg-5 offset-lg-2">
            <form className="footer-newsletter mb-4 mb-lg-0">
              <h5 className="footer-title">Get valuable updates &amp; insights</h5>
              <div className="footer-newsletter__field">
                <SafeInput className="form-control" type="email" placeholder="Your email here" aria-label="Email address" />
                <button type="submit" aria-label="Subscribe"><img src="/assets/images/arrow-line-dark.svg" alt="" /></button>
              </div>
              <p className="footer-newsletter__note">
                By signing up to receive emails, you agree to our <a href="#coming-soon">Privacy Policy.</a> We treat your
                information responsibly. Unsubscribe anytime.
              </p>
            </form>
          </div>
          )}
          {/* while the newsletter is hidden, "Follow Us" lines up under the Community column */}
          <div className={`col-lg-3 ${SHOW_NEWSLETTER ? "" : "offset-lg-2"}`}>
            <h5 className="footer-follow">Follow Us</h5>
            <div className="d-flex gap-2">
              <a className="social-pebble social-pebble--pink" href="https://www.instagram.com/momspopstots" aria-label="Instagram" target="_blank"><img src="/assets/images/instagram.svg" alt="" width={20} height={20} /></a>
              <a className="social-pebble social-pebble--blue" href="https://www.facebook.com/profile.php?id=61586565530340" aria-label="Facebook" target="_blank"><img src="/assets/images/facebook.svg" alt="" width={20} height={20} /></a>
              <a className="social-pebble social-pebble--green" href="https://chat.whatsapp.com/HaNgqGUfrH1LaOrak1SJhD" aria-label="WhatsApp" target="_blank"><img src="/assets/images/whatsapp.svg" alt="" width={20} height={20} /></a>
              <a className="social-pebble social-pebble--yellow" href="https://www.linkedin.com/company/moms-pops-tots/" aria-label="Linkedin" target="_blank"><img src="/assets/images/linkedin.svg" alt="" width={20} height={20} /></a>
            </div>
          </div>
        </div>

        <a
          className={`footer-top${visible ? " is-visible" : ""}`}
          href="#"
          aria-label="Back to top"
          onClick={scrollToTop}
        >
          <img src="/assets/images/arrow-up.svg" alt="" width={16} height={16} />
        </a>

        <div className="footer-bottom d-flex justify-content-between">
          <span>All rights reserved &copy; {new Date().getFullYear()}</span>
          <span>Project Owned and Managed by <strong>The PR Professionals</strong></span>
          <span>Copyright MOMS,POPS &amp; TOTS</span>
        </div>
      </div>
    </footer>
  );
}
