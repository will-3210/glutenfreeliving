export default function RecipesLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header skeleton */}
      <div className="mb-10 space-y-3">
        <div className="skeleton h-3 w-24 rounded-full" />
        <div className="skeleton h-10 w-64 rounded-lg" />
        <div className="skeleton h-4 w-96 rounded" />
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar skeleton */}
        <aside className="lg:w-56 shrink-0 space-y-4">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="skeleton h-8 rounded-lg" />
          ))}
        </aside>

        {/* Grid skeleton */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="skeleton aspect-[4/3] rounded-xl" />
              <div className="skeleton h-3 w-20 rounded" />
              <div className="skeleton h-5 w-full rounded" />
              <div className="skeleton h-5 w-3/4 rounded" />
              <div className="skeleton h-3 w-32 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
