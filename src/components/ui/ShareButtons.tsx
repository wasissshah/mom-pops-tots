"use client";

import { useEffect, useRef, useState } from "react";

// Share buttons used on the event detail sidebar and the e-magazine article page.
// Facebook / WhatsApp open their share page, Instagram uses the phone's share sheet (it has no web share link)
// or copies the link, Copy link copies the current page URL. Short feedback ("Link copied!") goes in `message`.
export function useShare(title: string) {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const flash = (text: string) => {
    setMessage(text);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 3000);
  };

  const pageUrl = () => window.location.href;

  const copyLink = async (okText: string) => {
    try {
      await navigator.clipboard.writeText(pageUrl());
      flash(okText);
    } catch {
      // clipboard API blocked (e.g. http, old browser) – fall back to a hidden textarea
      const ta = document.createElement("textarea");
      ta.value = pageUrl();
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      flash(ok ? okText : "Couldn't copy the link");
    }
  };

  const openShare = (network: "facebook" | "whatsapp") => {
    const url = encodeURIComponent(pageUrl());
    const text = encodeURIComponent(title);
    const shareUrl = network === "facebook"
      ? `https://www.facebook.com/sharer/sharer.php?u=${url}`
      : `https://wa.me/?text=${text}%20${url}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=600");
  };

  const shareInstagram = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: pageUrl() });
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return; // user closed the share sheet
      }
    }
    await copyLink("Link copied – paste it in your Instagram story or bio");
  };

  const buttons = [
    { cls: "pink", icon: "instagram", label: "Share on Instagram", run: shareInstagram },
    { cls: "blue", icon: "facebook", label: "Share on Facebook", run: () => openShare("facebook") },
    { cls: "green", icon: "whatsapp", label: "Share on WhatsApp", run: () => openShare("whatsapp") },
    { cls: "yellow", icon: "copy", label: "Copy link", run: () => copyLink("Link copied!") },
  ];

  const icons = buttons.map((b) => (
    <a
      key={b.icon}
      className={`social-pebble social-pebble--${b.cls}`}
      href="#"
      role="button"
      aria-label={b.label}
      onClick={(e) => { e.preventDefault(); b.run(); }}
    >
      <img src={`/assets/images/${b.icon}.svg`} alt="" width={20} height={20} />
    </a>
  ));

  return { icons, message };
}
