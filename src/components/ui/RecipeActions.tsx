'use client'

type Props = {
  title: string
}

export default function RecipeActions({ title }: Props) {
  return (
    <div className="flex items-center gap-1 ml-auto no-print">
      <button
        onClick={() => window.print()}
        className="p-2 rounded-lg hover:bg-stone-100 transition-colors"
        aria-label="Print recipe"
        title="Print"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>
        </svg>
      </button>
      <button
        onClick={() => {
          if (navigator.share) {
            navigator.share({ title, url: window.location.href })
          } else {
            navigator.clipboard?.writeText(window.location.href)
          }
        }}
        className="p-2 rounded-lg hover:bg-stone-100 transition-colors"
        aria-label="Share recipe"
        title="Share"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
        </svg>
      </button>
    </div>
  )
}
