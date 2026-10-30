import Link from "next/link";
import DoodleSection from "@/components/ui/DoodleSection";

export default function CategoryHeading() {
    return (
        <DoodleSection className="emag-heading">
            <img className="doodle emag-heading__doodle emag-heading__doodle--left" src="/assets/images/jellyfish.svg" alt="" />
            <img className="doodle emag-heading__doodle emag-heading__doodle--right" src="/assets/images/book2.svg" alt="" />
            <div className="container">
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                        <li className="breadcrumb-item"><Link href="/e-magazine">E-Magazine</Link></li>
                        <li className="breadcrumb-item active" aria-current="page">All Articles</li>
                    </ol>
                </nav>
                <div className="text-center">
                    <span className="section-eyebrow d-block">E-Magazine</span>
                    <h1 className="section-title section-title--center">All Articles</h1>
                    <p className="emag-heading__text">
                        Every story from every corner of MPT — parenting, pregnancy, education, wellness, and everyday family life — all in one place.
                    </p>
                </div>
            </div>
        </DoodleSection>
    );
}