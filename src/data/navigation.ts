export type NavLink = { label: string; href: string };

export const mainNavLinks: NavLink[] = [
  { label: "Events", href: "/event" },
  { label: "E-Magazine", href: "/e-magazine" },
  { label: "Community", href: "#coming-soon" },
  { label: "Family Lifestyle", href: "#coming-soon" },
  { label: "Family Savings", href: "#coming-soon" },
];

export const drawerNavLinks: NavLink[] = [
  { label: "E-Magazine", href: "/e-magazine" },
  { label: "Events", href: "/event" },
  { label: "Family Offers", href: "#coming-soon" },
  { label: "Community", href: "#coming-soon" },
  { label: "Things to do / Around Town", href: "#coming-soon" },
  { label: "Dedicated Homeschooling", href: "#coming-soon" },
  { label: "Family Savings & Exclusive Perks", href: "#coming-soon" },
  { label: "Contact Us", href: "#coming-soon" },
];

export const cities = [
  "Abu Dhabi",
  "Doha",
  "Dubai",
  "Jeddah",
  "Kuwait",
  "Muscat",
  "Manama",
  "Riyadh",
  "Sharjah",
];

// Footer links: only the events and E-Magazine pages are live, everything else opens the "Coming soon" popup
const SOON = "#coming-soon";
const LIVE_LINKS: Record<string, string> = {
  "Events Calendar": "/event",
  Events: "/event",
  "E-Magazine": "/e-magazine",
};
const footerLink = (label: string) => ({ label, href: LIVE_LINKS[label] ?? SOON });

export const footerColumns = [
  {
    title: "Community",
    links: ["About Us", "Find Your Tribe", "Podcast", "Knowledge Zone", "FAQs", "Contact Us"].map(footerLink),
  },
  {
    title: "Explore",
    links: ["Business Directory", "Family Offers", "Reviews", "E-Magazine", "Claim Your Sample"].map(footerLink),
  },
  {
    title: "Events",
    links: ["Events Calendar", "Events", "Voting", "List an Event"].map(footerLink),
  },
  {
    title: "Businesses",
    links: ["List Your Business", "Become a Partner", "Advertise & Sponsor", "Pricing"].map(footerLink),
  },
];
