// Static content for the E-Magazine detail page (replace with the API response later).
// Placeholder images come from /assets/images, swap them for the real article photos.
import type { Article } from "@/data/eMagazine";

export type ArticleBlock =
    | { type: "heading"; text: string }
    | { type: "paragraph"; text: string }
    | { type: "list"; items: { lead?: string; text: string }[] }
    | { type: "image"; src: string; alt?: string };

export const articleDetail = {
    eyebrow: "E-Magazine . Family Life",
    title: "Raising Bilingual Kids in a Multicultural City",
    image: "/assets/images/hero1.jpg",
    author: { name: "Amira Hassan", avatar: "/assets/images/img2.jpg" },
    date: "Sep 12, 2026",
    blocks: [
        {
            type: "paragraph",
            text: "Walk into any playground in Dubai on a Friday morning and you'll hear it before you see it — Arabic tumbling into English, a burst of Tagalog, someone's grandmother calling out in Malayalam. For the families raising children here, multilingualism isn't a nice-to-have milestone tracked on a fridge chart. It's simply how the neighbourhood talks.",
        },
        {
            type: "paragraph",
            text: "But raising a child who is genuinely comfortable moving between languages — not just able to repeat a few phrases, but able to think, joke and argue in more than one — takes more than exposure. We spoke to five MPT families about what actually worked for them, and a few clear patterns emerged.",
        },
        { type: "heading", text: "Why Bilingualism Starts Earlier Than You Think" },
        {
            type: "paragraph",
            text: "Paediatric speech and language experts agree: the window for effortless language absorption is widest in the first five years, long before formal schooling begins. Children raised with two or more languages from birth don't usually experience delays — if anything, research increasingly points to cognitive benefits like stronger working memory and more flexible problem-solving.",
        },
        {
            type: "paragraph",
            text: "The catch is consistency. \"It's not about drilling vocabulary,\" says Amira, a Dubai-based mother of two who grew up speaking Arabic and French. \"It's about making sure each language has its own real, everyday reason to exist in your child's life — not just a lesson, but a relationship.\"",
        },
        { type: "image", src: "/assets/images/hero2.jpg" },
        { type: "heading", text: "Everyday Habits That Actually Work" },
        { type: "paragraph", text: "Across every family we spoke to, a few simple, repeatable habits came up again and again:" },
        {
            type: "list",
            items: [
                {
                    lead: "One parent, one language:",
                    text: "Many families found it easier for children to keep languages distinct when each parent consistently used their own — rather than switching mid-sentence.",
                },
                {
                    text: "Books in every language you speak: A rotating shelf of storybooks in each language, read aloud without translation, builds vocabulary far faster than flashcards ever could.",
                },
                {
                    text: "Let TV and music do some of the work: Cartoons, nursery rhymes and podcasts in a target language add hours of passive listening children absorb without even trying.",
                },
            ],
        },
        { type: "image", src: "/assets/images/hero3.jpg" },
        { type: "heading", text: "When It Feels Like It's Not Working" },
        {
            type: "paragraph",
            text: "Nearly every parent we interviewed described a stretch where one language seemed to be \"losing.\" A move, a new school, a season where English simply became the path of least resistance at home. The families who came out the other side didn't panic or push harder — they made small, sustainable adjustments: one dedicated language night a week, a grandparent video call in the \"weaker\" language, or simply reading one more book before bed.",
        },
        {
            type: "paragraph",
            text: "\"Consistency doesn't mean perfection,\" Amira adds. \"There were months we barely spoke French at home. What mattered was that we always came back to it.\"",
        },
        {
            type: "paragraph",
            text: "For families navigating this in a multicultural city like Dubai, the biggest reassurance may simply be this: a playground full of languages isn't a challenge to manage — it's the exact environment where bilingual children quietly, naturally thrive.",
        },
    ] as ArticleBlock[],
    tags: ["Bilingual Kids", "Family Life", "Parenting Tips", "Culture & Identity"],
};

const TEXT = "Real strategies from MPT parents who've moved past timeouts and towards connection-based discipline.";

export const relatedArticles: Article[] = [
    { img: "/assets/images/img1.jpg", category: "Parenting", date: "21 Sep, 2026", author: "Sophie Voelzing", readTime: "5 min read", title: "What Actually Works", text: TEXT, tone: "yellow" },
    { img: "/assets/images/img2.jpg", category: "Pregnancy & Baby", date: "21 Sep, 2026", author: "Sophie Voelzing", readTime: "5 min read", title: "Sibling Rivalry: A Survival Guide", text: TEXT, tone: "green" },
    { img: "/assets/images/hero2.jpg", category: "Kids", date: "21 Sep, 2026", author: "Sophie Voelzing", readTime: "5 min read", title: "Co-Parenting Across Two Homes", text: TEXT, tone: "pink" },
    { img: "/assets/images/hero3.jpg", category: "Education", date: "21 Sep, 2026", author: "Sophie Voelzing", readTime: "5 min read", title: "Setting Boundaries Without Guilt", text: TEXT, tone: "yellow" },
    { img: "/assets/images/hero1.jpg", category: "Parenting", date: "21 Sep, 2026", author: "Sophie Voelzing", readTime: "5 min read", title: "The Truth About “Perfect” Parenting", text: TEXT, tone: "green" },
    { img: "/assets/images/img1.jpg", category: "Kids", date: "21 Sep, 2026", author: "Sophie Voelzing", readTime: "5 min read", title: "Talking to Toddlers", text: TEXT, tone: "pink" },
    { img: "/assets/images/img2.jpg", category: "Education", date: "21 Sep, 2026", author: "Sophie Voelzing", readTime: "5 min read", title: "When to Step In (and When Not To)", text: TEXT, tone: "yellow" },
    { img: "/assets/images/hero2.jpg", category: "Pregnancy & Baby", date: "21 Sep, 2026", author: "Sophie Voelzing", readTime: "5 min read", title: "Newborn Sleep Myths, Busted", text: TEXT, tone: "green" },
];