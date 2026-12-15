export type EnquiryType = {
    id: string;
    title: string;
    text: string;
    icon: string;
    tone: "yellow" | "green" | "pink" | "blue";
};

export const enquiryTypes: EnquiryType[] = [
    { id: "general", title: "General Enquiry", text: "Questions about MPT, the platform or its services.", icon: "contact-chat.svg", tone: "yellow" },
    { id: "partnerships", title: "Partrnerships & Events", text: "Brand collaborations and strategic partnerships.", icon: "contact-people.svg", tone: "green" },
    { id: "advertising", title: "Advertising & Marketing", text: "Website, e-magazine and promotional opportunities.", icon: "contact-megaphone.svg", tone: "pink" },
    { id: "community", title: "Community Groups Support", text: "Exhibiting, sponsorships and event participation.", icon: "contact-calendar.svg", tone: "blue" },
    { id: "content", title: "Content & Contributors", text: "Experts, writers, creators and contributors.", icon: "contact-document.svg", tone: "yellow" },
    { id: "support", title: "Support", text: "Account, community, directory or platform-related assistance.", icon: "contact-headset.svg", tone: "green" },
];

export const contactTopics = ["General Enquiry", "Partnerships", "Event & Exhibitions", "Advertising", "Support"];
export const eventInterests = ["Speaking", "Exhibiting", "Sponsorship", "Attending"];

export const contactSteps = [
    { title: "Tell us why you’re here", text: "Pick an enquiry type and we’ll only ask the questions that matter." },
    { title: "We route it to the right team", text: "Partnerships, events, editorial or support. Your message lands with the people who can help." },
    { title: "You get a reference", text: "We confirm by email with your reference number, then get back to you as soon as possible." },
];

const brandText = "Real strategies from MPT parents who’ve moved past timeouts and towards connection-based discipline.";
export const brandCards = [
    { tag: "Advertising", title: "Advertise With MPT", text: brandText, image: "/assets/images/hero1.jpg" },
    { tag: "Events", title: "Exhibit at MPT Events", text: brandText, image: "/assets/images/hero2.jpg" },
    { tag: "Partner Portal", title: "Become a Business Partner", text: brandText, image: "/assets/images/hero3.jpg" },
    { tag: "e-magazine", title: "MPT E-MAGAZINE", text: brandText, image: "/assets/images/img1.jpg" },
];

export const contactFaqs = [
    {
        q: "Why should I choose MPT over other parenting platforms?",
        a: [
            "MPT is designed specifically for modern families in the GCC, bringing together everything parents and caregivers need in one trusted space. Unlike generic platforms, MPT combines localized community support, expert-backed guidance, and curated family experiences tailored to your region and lifestyle.",
            "With MPT, you can easily connect with nearby parents, discover relevant resources, and access exclusive deals and events—all personalized to your child’s age and your family’s needs. We prioritize trust and quality, ensuring that the advice you receive and the services you explore are reliable and relevant.",
            "Ultimately, MPT simplifies parenting by helping you save time, make informed decisions, and feel supported every step of the way.",
        ],
    },
    { q: "Who can use MPT, parents, nannies, or extended family members?", a: ["MPT is open to parents, nannies, grandparents and anyone who helps raise a child."] },
    { q: "Which GCC countries does MPT currently operate in?", a: ["MPT currently serves families across the GCC. Select your city in the header to see what’s near you."] },
    { q: "Is MPT free to use, or are there premium features?", a: ["Browsing MPT is free. Some events, offers and partner services may have their own pricing."] },
    { q: "How can I find local parenting communities near me?", a: ["Use the Community and Directory pages and pick your city to find groups, classes and meetups nearby."] },
];