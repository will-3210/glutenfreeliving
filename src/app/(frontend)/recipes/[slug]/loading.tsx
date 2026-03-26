export default function RecipeDetailLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8">
        {[80, 60, 120].map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-stone-300">/</span>}
            <div className={`skeleton h-3 rounded`} style={{ width: w }} />
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {/* Category + title */}
          <div className="skeleton h-3 w-24 rounded" />
          <div className="skeleton h-12 w-full rounded-lg" />
          <div className="skeleton h-12 w-3/4 rounded-lg" />
          <div className="skeleton h-5 w-full rounded" />
          <div className="skeleton h-5 w-5/6 rounded" />

          {/* Meta row */}
          <div className="flex gap-4 py-4 border-y border-stone-100">
            <div className="skeleton h-4 w-28 rounded" />
            <div className="skeleton h-4 w-28 rounded" />
            <div className="skeleton h-4 w-20 rounded ml-auto" />
          </div>

          {/* Hero image */}
          <div className="skeleton aspect-video rounded-2xl" />

          {/* Quick stats */}
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton h-20 rounded-xl" />
            ))}
          </div>

          {/* Body paragraphs */}
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton h-4 rounded" style={{ width: `${75 + Math.random() * 25}%` }} />
          ))}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="border border-stone-200 rounded-2xl p-6 space-y-3">
            <div className="skeleton h-6 w-32 rounded" />
            {/* Serving adjuster */}
            <div className="skeleton h-10 rounded-xl" />
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton h-5 rounded" style={{ width: `${60 + Math.random() * 35}%` }} />
            ))}
          </div>
          <div className="border border-stone-200 rounded-2xl overflow-hidden">
            <div className="skeleton h-14 w-full" />
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex justify-between px-5 py-3 border-t border-stone-100">
                <div className="skeleton h-4 w-28 rounded" />
                <div className="skeleton h-4 w-12 rounded" />
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
