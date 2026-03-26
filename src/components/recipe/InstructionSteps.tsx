import Image from 'next/image'
import { cn } from '@/lib/utils'

type Step = {
  step: string
  tip?: string
  image?: { url?: string; alt?: string } | null
}

type Props = {
  steps: Step[]
  className?: string
}

export default function InstructionSteps({ steps, className }: Props) {
  return (
    <ol className={cn('space-y-8 recipe-instructions', className)}>
      {steps.map((step, i) => (
        <li key={i} className="flex gap-5">
          <div className="shrink-0 w-8 h-8 rounded-full bg-[var(--color-sage-600)] text-white flex items-center justify-center text-sm font-bold mt-0.5">
            {i + 1}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-stone-700 leading-relaxed mb-3">{step.step}</p>
            {step.tip && (
              <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-sm text-amber-800 mb-3">
                <span className="shrink-0 font-semibold">💡 Tip:</span>
                <span>{step.tip}</span>
              </div>
            )}
            {step.image && (
              <div className="relative aspect-video rounded-xl overflow-hidden mt-3">
                <Image
                  src={
                    typeof step.image === 'object' && step.image !== null
                      ? (step.image as Record<string, string>).url || ''
                      : ''
                  }
                  alt={
                    typeof step.image === 'object' && step.image !== null
                      ? (step.image as Record<string, string>).alt || `Step ${i + 1}`
                      : `Step ${i + 1}`
                  }
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
