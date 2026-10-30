import Skeleton from "@/components/ui/Skeleton";

// Placeholder for the home "E-Magazine" section: 2 featured articles + a row of cards
export default function MagazineSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading articles">
      <div className="row g-4 mb-5 pb-4">
        {[0, 1].map((i) => (
          <div className={i === 1 ? "d-none d-lg-block col-lg-6" : "col-lg-6"} key={i}>
            <div className="d-flex gap-4">
              <Skeleton width="45%" height="24rem" radius="2rem" />
              <div className="flex-grow-1">
                <Skeleton width="40%" height="0.8rem" />
                <Skeleton width="90%" height="1.6rem" className="mt-3" />
                <Skeleton width="75%" height="1.6rem" className="mt-2" />
                <Skeleton height="0.9rem" className="mt-4" />
                <Skeleton width="80%" height="0.9rem" className="mt-2" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="row g-4">
        {[0, 1, 2, 3].map((i) => (
          <div className={i > 0 ? "d-none d-md-block col-md-6 col-xl-3" : "col-md-6 col-xl-3"} key={i}>
            <Skeleton height="13rem" radius="1.25rem" />
            <Skeleton width="35%" height="0.8rem" className="mt-3" />
            <Skeleton width="85%" height="1.3rem" className="mt-2" />
            <Skeleton height="0.9rem" className="mt-3" />
          </div>
        ))}
      </div>
    </div>
  );
}
