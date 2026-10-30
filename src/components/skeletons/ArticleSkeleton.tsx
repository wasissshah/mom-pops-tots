import Skeleton from "@/components/ui/Skeleton";

// Placeholder for the e-magazine article page (title, cover, text lines)
export default function ArticleSkeleton() {
  return (
    <section className="emag-article" aria-busy="true" aria-label="Loading article">
      <div className="py-4"></div>
      <div className="container">
        <div className="emag-article__layout">
          <div className="emag-article__main">
            <div className="text-center mb-4">
              <Skeleton width="12rem" height="1rem" className="mx-auto" />
              <Skeleton width="60%" height="3rem" className="mx-auto mt-3" />
            </div>
            <Skeleton height="30rem" radius="3rem" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} height="1rem" className="mt-3" width={i === 5 ? "55%" : "100%"} />
            ))}
          </div>
          <Skeleton height="40rem" radius="2rem" />
        </div>
      </div>
    </section>
  );
}
