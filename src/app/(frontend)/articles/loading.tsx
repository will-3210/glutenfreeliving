export default function ArticlesLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 space-y-3">
        <div className="skeleton h-3 w-24 rounded-full" />
        <div className="skeleton h-10 w-64 rounded-lg" />
        <div className="skeleton h-4 w-96 rounded" />
      </div>

      {/* Tab bar skeleton */}
      <div className="flex gap-2 mb-10 border-b border-stone-100 pb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton h-9 w-20 rounded-full" />
        ))}
      </div>

      {/* Featured skeleton */}
      <div className="mb-12 space-y-4">
        <div className="skeleton aspect-[16/9] rounded-2xl" />
        <div className="skeleton h-3 w-24 rounded" />
        <div className="skeleton h-8 w-3/4 rounded-lg" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-2/3 rounded" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <div className="skeleton aspect-[16/10] rounded-xl" />
            <div className="skeleton h-3 w-20 rounded" />
            <div className="skeleton h-5 w-full rounded" />
            <div className="skeleton h-4 w-3/4 rounded" />
          </div>
        ))}
      </div>
    </div>
  )
}
