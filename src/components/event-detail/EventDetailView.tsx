"use client";

import { useCallback } from "react";
import Link from "next/link";
import DoodleSection from "@/components/ui/DoodleSection";
import EventBanner from "@/components/event/EventBanner";
import PageBanner from "@/components/event/PageBanner";
import DetailSkeleton from "@/components/skeletons/DetailSkeleton";
import AboutEvent from "./AboutEvent";
import Activities from "./Activities";
import LocationBlock from "./LocationBlock";
import HostedBy from "./HostedBy";
import Sidebar from "./Sidebar";
import RegisterForm from "./RegisterForm";
import { getEventDetail } from "@/api/eventDetail";
import { useApi } from "@/hooks/useApi";
import { useIsMobile } from "@/hooks/useIsMobile";
import { closedMessage } from "@/lib/closedEvents";

// Loads GET /api/v1/events/{id} and fills the page. Activities and Hosted By are still static.
export default function EventDetailView({ id }: { id?: number }) {
  const fetchDetail = useCallback(() => {
    if (!id) return Promise.reject(new Error("Missing event id in the URL (?id=)"));
    return getEventDetail(id);
  }, [id]);
  const { data: apiEvent, loading, error } = useApi(fetchDetail, `Event ${id ?? "?"}`, { localized: false });
  // events listed in lib/closedEvents.ts are closed here even if the API still says registration is open
  const closedNote = apiEvent ? closedMessage(apiEvent.id) : undefined;
  const event = apiEvent && closedNote ? { ...apiEvent, registration_open: false } : apiEvent;
  // Only ONE registration form is rendered (below 992px inside the content, above it full width at the bottom).
  // Rendering both and hiding one with CSS gave two id="register" sections, and "Register now" / slot links
  // jumped to the first one, which is the hidden mobile copy on desktop, so nothing happened.
  const isSmall = useIsMobile(991.98);

  if (loading) return <DetailSkeleton />;

  if (error || !event) {
    return (
        <>
          <PageBanner sm />
          <section className="event-detail">
            <div className="container text-center">
              <h2 className="section-title section-title--center">Event not found</h2>
              <p className="event-detail__text">We couldn&apos;t load this event. It may have ended or the link is wrong.</p>
              <Link className="btn btn-primary" href="/event">Back to events</Link>
            </div>
          </section>
        </>
    );
  }

  return (
      <DoodleSection>
        <EventBanner event={event} sm />

        <section className="event-detail">
          <img className="doodle event-detail__doodle event-detail__doodle--jellyfish" src="/assets/images/jellyfish.svg" alt="" />
          <img className="doodle event-detail__doodle event-detail__doodle--stars" src="/assets/images/star.svg" alt="" />
          <img className="doodle event-detail__doodle event-detail__doodle--globe" src="/assets/images/globe-pink.svg" alt="" />
          <div className="container">
            <div className="wrapper">
              <nav aria-label="breadcrumb" className="mb-4 d-none d-lg-block">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                  <li className="breadcrumb-item"><Link href="/event">Events</Link></li>
                  <li className="breadcrumb-item active" aria-current="page">{event.title}</li>
                </ol>
              </nav>
              {closedNote && (
                  <div className="alert alert-warning text-center fw-semibold mt-4 mb-0" role="alert">
                    {closedNote}
                  </div>
              )}
              <div className="row g-4">
                <div className="col-lg-8">
                  <div className="mt-4 mt-lg-5"></div>
                  <AboutEvent event={event} />
                  <div className="d-lg-none mb-4">
                    {event.registration_open === false ? (
                        <button className="btn btn-primary" type="button" disabled>Registration closed</button>
                    ) : (
                        <div className="text-center"><a className="btn btn-primary" href="#register">Register now</a></div>
                    )}
                  </div>
                  <Activities event={event} />
                </div>
                <div className="col-lg-4 d-none d-lg-flex">
                  <Sidebar event={event} />
                </div>
              </div>
            </div>
          </div>
        </section>
        <RegisterForm event={event} />
        <section className="event-detail mt-5">
          <div className="container">
            <div className="wrapper">
              <div className="row g-4">
                <div className="col-lg-8">
                  <LocationBlock event={event} />
                  <HostedBy event={event} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </DoodleSection>
  );
}