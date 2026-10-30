// Static content for the About Us page (replace with API data later).
// Images are placeholders from /assets/images, swap them for the real photos.

export type Tone = "pink" | "blue" | "green" | "yellow";

export const aboutHero = {
    eyebrow: "About Moms, Pops & Tots",
    title: "Raising Families. Building",
    highlight: "Communities.",
    text: "Parenting was never meant to happen alone. MPT brings moms, pops and tots together through trusted information, meaningful connections, family experiences and resources designed for every stage of the journey.",
    cta: { label: "Explore now", href: "/e-magazine" },
    main: "/assets/images/hero1.jpg",
    top: "/assets/images/img1.jpg",
    bottom: "/assets/images/hero3.jpg",
};

export const aboutStory = {
    img: "/assets/images/hero2.jpg",
    badge: "Because every family deserves a village.",
    eyebrow: "Our story",
    title: "More Than Parenting.",
    highlight: "It's a Village.",
    intro:
        "Family life comes with hundreds of questions, discoveries, milestones and moments worth sharing. But finding trustworthy information, the right people, useful services and meaningful family experiences often means searching across dozens of different places.",
    lead: "MPT was created to bring those pieces together.",
    text: "We are building a family-focused platform where parents can discover trusted content, connect with communities, find family-friendly businesses and activities, access exclusive opportunities and navigate every stage of family life with a little more confidence — and a lot more support.",
};

export type TeamMember = { img: string; name: string; role: string; text: string; tone: Tone };
export const team: TeamMember[] = [
    { img: "/assets/images/img2.jpg", name: "Amira Hassan", role: "Founder & Principal", text: "I started MPT to give every child a place where curiosity is welcomed and every little milestone is celebrated", tone: "yellow" },
    { img: "/assets/images/img1.jpg", name: "Sarah Khan", role: "Head of Academics", text: "Shapes our curriculum with 12 years of experience in early childhood education.", tone: "green" },
    { img: "/assets/images/hero2.jpg", name: "Omar Siddiqui", role: "Student Counselor", text: "Helps students grow with confidence, kindness, and emotional well-being.", tone: "pink" },
    { img: "/assets/images/hero3.jpg", name: "Fatima Ali", role: "Arts & Activities Lead", text: "Brings creativity to life through art, music, and hands-on learning.", tone: "blue" },
    { img: "/assets/images/hero1.jpg", name: "Amira Hassan", role: "Founder & Principal", text: "I started MPT to give every child a place where curiosity is welcomed and every little milestone is celebrated", tone: "yellow" },
];

export const teamSocials = [
    { cls: "pink", icon: "instagram", label: "Instagram" },
    { cls: "blue", icon: "facebook", label: "Facebook" },
    { cls: "green", icon: "whatsapp", label: "WhatsApp" },
    { cls: "yellow", icon: "linkedin", label: "LinkedIn" },
    { cls: "pink", icon: "email", label: "Email" },
];

export const mission = {
    eyebrow: "Our mission",
    text: "MPT exists to connect families with the people, knowledge, experiences and opportunities that can make everyday family life better.",
    values: [
        { icon: "event-icon1.svg", title: "Meet & connect" },
        { icon: "event-icon2.svg", title: "Meaningful Activities" },
        { icon: "event-icon3.svg", title: "Quality Time" },
        { icon: "event-icon4.svg", title: "Trusted Community" },
    ].map((v) => ({ ...v, text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." })),
};

export const trio = {
    tagline: "One community. Every part of the family.",
    columns: [
        { tone: "pink", tag: "Moms", img: "/assets/images/hero2.jpg", title: "Supporting every version of motherhood.", text: "From pregnancy and postpartum to parenting, wellbeing, careers and everything in between.", cta: "Explore for moms" },
        { tone: "blue", tag: "Pops", img: "/assets/images/img1.jpg", title: "Because dads are part of the conversation too.", text: "Practical advice, experiences, communities and content that recognise important role fathers play in family life.", cta: "Explore for pops" },
        { tone: "yellow", tag: "Tots", img: "/assets/images/hero3.jpg", title: "Celebrating every little milestone together", text: "Development, learning, activities, education, wellbeing and experiences designed around growing children.", cta: "Explore for tots" },
    ],
    journeyTitle: "Your journey, your way",
    journeyText:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
};

export const stats = [
    { value: "10K+", label: "Community Members", tone: "yellow" },
    { value: "1K+", label: "Family Businesses", tone: "green" },
    { value: "100+", label: "Articles & Resources", tone: "pink" },
    { value: "80+", label: "Events & Experiences", tone: "blue" },
];

export type Tile = {
    kind: "image" | "info";
    tone: Tone;
    area: string; // CSS grid-area class suffix
    title?: string;
    text?: string;
    tag?: string;
    caption?: string;
    img?: string;
    shape?: "tr" | "tl" | "arch" | "br" | "plain";
    href: string;
};
export const tiles: Tile[] = [
    { kind: "image", tone: "pink", area: "emag", tag: "E-Magazine", caption: "Stories, expert advice and inspiration.", img: "/assets/images/hero1.jpg", shape: "tr", href: "/e-magazine" },
    { kind: "info", tone: "pink", area: "community", title: "Community", text: "Find your people and join your tribe.", href: "#" },
    { kind: "info", tone: "green", area: "directory", title: "Directory", text: "Find family-focused businesses and services.", href: "#" },
    { kind: "image", tone: "green", area: "events", tag: "Events", caption: "Discover family experiences happening around you.", img: "/assets/images/img1.jpg", shape: "arch", href: "/event" },
    { kind: "image", tone: "yellow", area: "savings", tag: "Family Savings", caption: "Unlock exclusive offers and benefits.", img: "/assets/images/img2.jpg", shape: "tl", href: "#" },
    { kind: "info", tone: "yellow", area: "reviews", title: "Reviews", text: "Discover recommendations from the MPT ecosystem.", href: "#" },
    { kind: "info", tone: "blue", area: "voting", title: "Voting & Awards", text: "Celebrate brands and experiences within the family ecosystem.", href: "#" },
    { kind: "image", tone: "green", area: "podcasts", tag: "Podcasts", caption: "Listen, learn and connect.", img: "/assets/images/hero3.jpg", shape: "plain", href: "#" },
    { kind: "image", tone: "blue", area: "knowledge", tag: "Knowledge & Growth", caption: "Expert-backed resources for parenting, child development and education.", img: "/assets/images/hero2.jpg", shape: "br", href: "#" },
    { kind: "info", tone: "green", area: "tools", title: "Tools & Trackers", text: "Useful tools for different stages of family life.", href: "#" },
];

export const stages = [
    { label: "Expecting", title: "Expecting", text: "MPT resources for this stage", img: "/assets/images/hero3.jpg", items: ["New Parent", "Due Date Tracker", "Expert Articles", "Pregnancy Communities", "Events & Workshops"] },
    { label: "New Parent", title: "New Parent", text: "MPT resources for this stage", img: "/assets/images/img1.jpg", items: ["Newborn Guides", "Sleep Support", "Expert Articles", "Parent Communities", "Events & Workshops"] },
    { label: "Toddler Years", title: "Toddler Years", text: "MPT resources for this stage", img: "/assets/images/img2.jpg", items: ["Milestone Tracker", "Play Ideas", "Expert Articles", "Toddler Communities", "Events & Workshops"] },
    { label: "Growing Kids", title: "Growing Kids", text: "MPT resources for this stage", img: "/assets/images/hero2.jpg", items: ["School Guides", "Activities", "Expert Articles", "Family Communities", "Events & Workshops"] },
    { label: "Family Life", title: "Family Life", text: "MPT resources for this stage", img: "/assets/images/hero1.jpg", items: ["Family Offers", "Things To Do", "Expert Articles", "Community Groups", "Events & Workshops"] },
];

export const trust = {
    eyebrow: "Trust & Knowledge",
    imgSmall: "/assets/images/img2.jpg",
    imgLarge: "/assets/images/hero1.jpg",
    points: [
        { n: "01", tone: "yellow", title: "Expert-Led", text: "Insights from professionals and specialists across parenting, education, wellbeing and family life." },
        { n: "02", tone: "green", title: "Community-Driven", text: "Real experiences, recommendations and conversations from families." },
        { n: "03", tone: "pink", title: "Practical", text: "Information designed to actually help families navigate everyday family life." },
    ],
    articles: Array.from({ length: 5 }, (_, i) => ({
        img: ["/assets/images/img1.jpg", "/assets/images/hero2.jpg", "/assets/images/hero3.jpg"][i % 3],
        tag: "News",
        time: "5 min read",
        title: "Being Part of a Community Supports Children's Mental Health and Social Growth.",
    })),
};

export const cities = {
    eyebrow: "Explore your city",
    text: "MPT combines a wider family community with local discovery, helping families find what's relevant around them.",
    items: [
        { name: "Dubai", img: "/assets/images/img1.jpg", tone: "yellow" },
        { name: "Abu Dhabi", img: "/assets/images/img2.jpg", tone: "green" },
        { name: "Muscat", img: "/assets/images/hero2.jpg", tone: "pink" },
        { name: "Doha", img: "/assets/images/hero3.jpg", tone: "yellow" },
    ],
};

export type Moment = { label: string; img: string; tone: Tone; wide?: boolean };
export const momentsTop: Moment[] = [
    { label: "", img: "/assets/images/hero3.jpg", tone: "green" },
    { label: "Families", img: "/assets/images/hero1.jpg", tone: "pink", wide: true },
    { label: "Children", img: "/assets/images/img1.jpg", tone: "yellow" },
    { label: "Podcast", img: "/assets/images/hero2.jpg", tone: "green" },
    { label: "", img: "/assets/images/img2.jpg", tone: "pink" },
];
export const momentsBottom: Moment[] = [
    { label: "", img: "/assets/images/img2.jpg", tone: "pink" },
    { label: "Family Moments", img: "/assets/images/hero2.jpg", tone: "green" },
    { label: "MPT Experience", img: "/assets/images/hero3.jpg", tone: "yellow" },
    { label: "Event", img: "/assets/images/hero1.jpg", tone: "pink", wide: true },
    { label: "", img: "/assets/images/img1.jpg", tone: "yellow" },
];

export const join = {
    eyebrow: "Join the village",
    title: "Whatever Stage You're In, There's a Place for You Here.",
    text: "Discover ideas. Meet your people. Find experiences. Access useful resources. And make family life a little more connected.",
    imgA: "/assets/images/hero2.jpg",
    imgB: "/assets/images/hero3.jpg",
};

export const partner = {
    eyebrow: "Partner with MPT",
    text: "MPT connects family-focused businesses with an engaged community through meaningful discovery, content, events, partnerships and advertising opportunities.",
    cards: [
        { icon: "book.svg", title: "Get Listed", text: "Join the MPT Directory." },
        { icon: "thumb.svg", title: "Partner With MPT", text: "Collaborate through campaigns, events and family experiences." },
        { icon: "movie-camera.svg", title: "Advertise With MPT", text: "Reach families across the MPT ecosystem." },
    ],
};