import { cn } from '@/lib/utils'

type Node = {
  type?: string
  text?: string
  bold?: boolean
  italic?: boolean
  underline?: boolean
  strikethrough?: boolean
  children?: Node[]
  tag?: string
  listType?: string
  url?: string
  fields?: { linkType?: string; url?: string; newTab?: boolean }
  value?: { url?: string; alt?: string }
  start?: number
  version?: number
  format?: number | string
}

type Props = {
  content: { root: { children: Node[] } } | null | undefined
  className?: string
}

// Decode HTML entities stored as literal text in the DB
function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&lsquo;/g, '\u2018')
    .replace(/&rsquo;/g, '\u2019')
    .replace(/&ldquo;/g, '\u201C')
    .replace(/&rdquo;/g, '\u201D')
    .replace(/&hellip;/g, '…')
    .replace(/&trade;/g, '™')
    .replace(/&reg;/g, '®')
    .replace(/&copy;/g, '©')
    // Numeric decimal: &#8217; → '
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(parseInt(n)))
    // Numeric hex: &#x2019; → '
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)))
}

function RenderNode({ node }: { node: Node }): React.ReactElement | null {
  // Text node — explicit type or has text without children
  if (node.type === 'text' || (node.text !== undefined && !node.children)) {
    if (!node.text) return <>{''}</>
    const decoded = decodeEntities(node.text)
    let el: React.ReactElement = <>{decoded}</>
    if (node.bold) el = <strong>{el}</strong>
    if (node.italic) el = <em>{el}</em>
    if (node.underline) el = <u>{el}</u>
    if (node.strikethrough) el = <s>{el}</s>
    return el
  }

  const children = node.children?.map((child, i) => (
    <RenderNode key={i} node={child} />
  ))

  switch (node.type) {
    case 'paragraph':
      return <p>{children}</p>

    case 'heading':
      switch (node.tag) {
        case 'h1': return <h1>{children}</h1>
        case 'h2': return <h2>{children}</h2>
        case 'h3': return <h3>{children}</h3>
        case 'h4': return <h4>{children}</h4>
        default:   return <h2>{children}</h2>
      }

    case 'list':
      if (node.listType === 'number' || node.listType === 'ordered') {
        return <ol>{children}</ol>
      }
      return <ul>{children}</ul>

    case 'listitem':
      return <li>{children}</li>

    case 'quote':
    case 'blockquote':
      return <blockquote>{children}</blockquote>

    case 'link': {
      const href = node.fields?.url || '#'
      return (
        <a
          href={href}
          target={node.fields?.newTab ? '_blank' : undefined}
          rel={node.fields?.newTab ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      )
    }

    case 'upload':
      if (node.value?.url) {
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={node.value.url} alt={node.value.alt || ''} className="rounded-xl w-full my-4" />
        )
      }
      return null

    case 'horizontalrule':
      return <hr />

    default:
      if (children?.length) return <>{children}</>
      if (node.text) return <>{decodeEntities(node.text)}</>
      return null
  }
}

export default function RichText({ content, className }: Props) {
  if (!content?.root?.children?.length) return null

  return (
    <div className={cn(
      'rich-text prose prose-stone max-w-none',
      'prose-headings:font-bold prose-headings:text-stone-900',
      'prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-3',
      'prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-2',
      'prose-p:text-stone-700 prose-p:leading-relaxed prose-p:my-3',
      'prose-ul:my-4 prose-ul:pl-6 prose-li:my-1',
      'prose-ol:my-4 prose-ol:pl-6',
      'prose-li:text-stone-700',
      'prose-blockquote:border-l-4 prose-blockquote:border-stone-300 prose-blockquote:pl-4 prose-blockquote:italic',
      'prose-a:text-[var(--color-sage-700)] prose-a:underline',
      'prose-hr:my-8',
      className
    )}>
      {content.root.children.map((node, i) => (
        <RenderNode key={i} node={node} />
      ))}
    </div>
  )
}
