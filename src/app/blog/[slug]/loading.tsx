export default function BlogArticleLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading article"
      className="bg-cream pb-16"
    >
      {/* Breadcrumb bar skeleton */}
      <div className="border-b border-sand bg-cream/80">
        <div className="container-page flex items-center gap-2 py-3 animate-pulse">
          <div className="h-3 w-12 rounded bg-sand" />
          <div className="h-3 w-3 rounded bg-sand" />
          <div className="h-3 w-10 rounded bg-sand" />
          <div className="h-3 w-3 rounded bg-sand" />
          <div className="h-3 w-48 max-w-[55vw] rounded bg-leaf-dark/15" />
        </div>
      </div>

      {/* Article body skeleton matching ArticleView */}
      <article className="container-page pt-8 md:pt-12 animate-pulse">
        {/* Category pills */}
        <div className="mb-4 flex gap-2">
          <div className="h-6 w-28 rounded-full bg-leaf-soft" />
          <div className="h-6 w-24 rounded-full bg-ember-soft" />
        </div>

        {/* Title */}
        <div className="h-10 w-full max-w-4xl rounded-xl bg-leaf-dark/15 md:h-12" />
        <div className="mt-3 h-10 w-3/4 max-w-2xl rounded-xl bg-leaf-dark/15 md:h-12" />

        {/* Author + date meta */}
        <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-sand pb-6">
          <div className="flex items-center gap-2">
            <div className="size-7 rounded-full bg-leaf-soft" />
            <div className="h-4 w-28 rounded bg-sand" />
          </div>
          <div className="h-4 w-24 rounded bg-sand" />
        </div>

        {/* Featured cover image */}
        <div className="mt-7 aspect-[16/9] max-h-[34rem] w-full rounded-2xl bg-[#F9ECE2] shadow-soft" />

        {/* Content paragraphs */}
        <div className="mt-9 space-y-4">
          <div className="h-4 w-full rounded bg-sand" />
          <div className="h-4 w-11/12 rounded bg-sand" />
          <div className="h-4 w-10/12 rounded bg-sand" />

          <div className="pt-4">
            <div className="h-7 w-72 max-w-full rounded-lg bg-leaf-dark/15" />
          </div>

          <div className="h-4 w-full rounded bg-sand" />
          <div className="h-4 w-full rounded bg-sand" />
          <div className="h-4 w-4/5 rounded bg-sand" />

          <div className="pt-4">
            <div className="h-7 w-64 max-w-full rounded-lg bg-leaf-dark/15" />
          </div>

          <div className="h-4 w-full rounded bg-sand" />
          <div className="h-4 w-9/12 rounded bg-sand" />
        </div>
      </article>
    </div>
  );
}
