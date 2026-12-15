"use client";

import { useState } from "react";
import PhoneField from "@/components/ui/PhoneField";
import DoodleSection from "@/components/ui/DoodleSection";

export default function CtaBanners() {
  const [phone, setPhone] = useState("");

  return (
    <DoodleSection className="cta">
      <img className="doodle cta__doodle cta__doodle--moon" src="/assets/images/moon.svg" alt="" />
      <div className="container">
        <div className="cta-banner cta-banner--green">
          <div className="cta-banner__copy">
            <h2>Want to be the First to know about our events?</h2>
            <p>Get new events sent straight to your WhatsApp - no spam, just good family plans.</p>
          </div>
          <form className="cta-banner__form" onSubmit={(e) => e.preventDefault()}>
            <PhoneField
              aria-label="WhatsApp number"
              placeholder="5X XXX XXXX"
              maxLength={12}
              value={phone}
              onChange={setPhone}
            />
            <button className="btn btn-primary btn-primary--green" type="submit">Sign up now</button>
          </form>
        </div>
        <div className="cta-banner cta-banner--pink d-none">
          <div className="cta-banner__copy">
            <h2>Want to list your family event here?</h2>
            <p>Speak to our team for more information.</p>
          </div>
          <a className="btn btn-primary" href="#">Become a partner</a>
          <img className="cta-banner__img" src="/assets/images/cycle.png" alt="" />
        </div>
      </div>
    </DoodleSection>
  );
}
