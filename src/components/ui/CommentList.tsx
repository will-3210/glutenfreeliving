import { formatDateRelative } from '@/lib/utils'
import StarRating from './StarRating'

type Comment = {
  id: string
  authorName: string
  content: string
  rating?: number
  createdAt: string
}

type Props = {
  comments: Comment[]
}

export default function CommentList({ comments }: Props) {
  if (!comments.length) {
    return (
      <p className="text-sm text-stone-500 italic py-4">
        No comments yet — be the first to share your thoughts!
      </p>
    )
  }

  return (
    <div className="space-y-6">
      {comments.map((comment) => (
        <div key={comment.id} className="flex gap-4">
          <div className="shrink-0 w-10 h-10 rounded-full bg-[var(--color-sage-200)] flex items-center justify-center text-[var(--color-sage-700)] font-semibold text-sm">
            {comment.authorName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1.5 flex-wrap">
              <span className="font-medium text-stone-900 text-sm">{comment.authorName}</span>
              {comment.rating && (
                <StarRating rating={comment.rating} size="sm" />
              )}
              <span className="text-xs text-stone-400 ml-auto">
                {formatDateRelative(comment.createdAt)}
              </span>
            </div>
            <p className="text-sm text-stone-700 leading-relaxed">{comment.content}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
