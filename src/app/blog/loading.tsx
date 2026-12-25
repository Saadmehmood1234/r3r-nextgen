export default function BlogLoading() {
  return (
    <div aria-busy="true" aria-label="Loading blog articles">
      {/* Hero Skeleton matching BlogHero */}
      <section className="bg-linear-to-b from-sand to-cream py-12 md:py-16">
        <div className="container-page animate-pulse">
          <div className="flex items-center gap-3">
            <div className="h-3.5 w-36 rounded-full bg-ember/25" />
            <div className="h-0.5 w-12 rounded-full bg-leaf/30" />
          </div>

          <div className="mt-4 h-10 w-full max-w-2xl rounded-xl bg-leaf-dark/15 md:h-12" />
          <div className="mt-3 h-4 w-full max-w-xl rounded-lg bg-leaf-dark/10" />
          <div className="mt-2 h-4 w-4/5 max-w-lg rounded-lg bg-leaf-dark/10" />

          {/* Category filter pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[92, 118, 104, 132, 96].map((w, idx) => (
              <div
                key={idx}
                style={{ width: `${w}px` }}
                className={`h-8 rounded-full ${
                  idx === 0 ? "bg-leaf-dark/20" : "bg-white/90"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Post Grid Skeleton */}
      <section className="bg-cream py-10 md:py-14">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl border border-leaf-dark/10 bg-white shadow-soft"
              >
                {/* Cover image placeholder */}
                <div className="aspect-[16/10] w-full bg-[#F9ECE2]" />

                <div className="p-5 sm:p-6">
                  {/* Category & date */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-5 w-24 rounded-full bg-leaf-soft" />
                    <div className="h-3.5 w-20 rounded-full bg-sand" />
                  </div>

                  {/* Title */}
                  <div className="mt-4 h-5 w-11/12 rounded-lg bg-leaf-dark/15" />
                  <div className="mt-2 h-5 w-3/4 rounded-lg bg-leaf-dark/15" />

                  {/* Excerpt */}
                  <div className="mt-4 space-y-2">
                    <div className="h-3.5 w-full rounded bg-sand" />
                    <div className="h-3.5 w-5/6 rounded bg-sand" />
                  </div>

                  {/* Read more */}
                  <div className="mt-5 h-4 w-24 rounded-full bg-ember/25" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
