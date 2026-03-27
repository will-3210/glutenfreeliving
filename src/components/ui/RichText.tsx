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
  relationTo?: string
  value?: { url?: string; alt?: string }
  format?: number | string
  direction?: string
  indent?: number
  version?: number
}

type Props = {
  content: { root: { children: Node[] } } | null | undefined
  className?: string
}

function RenderNode({ node }: { node: Node }): React.ReactElement | null {
  // Text node — either explicit type='text' or has a text property (our import format)
  if (node.type === 'text' || (node.text !== undefined && !node.children)) {
    if (!node.text) return <>{''}</>
    let el: React.ReactElement = <>{node.text}</>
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
        default: return <h2>{children}</h2>
      }
    case 'list':
      if (node.listType === 'number') return <ol>{children}</ol>
      return <ul>{children}</ul>
    case 'listitem':
      return <li>{children}</li>
    case 'quote':
      return <blockquote>{children}</blockquote>
    case 'link': {
      const href = node.fields?.url || '#'
      const newTab = node.fields?.newTab
      return (
        <a
          href={href}
          target={newTab ? '_blank' : undefined}
          rel={newTab ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      )
    }
    case 'upload':
      if (node.value?.url) {
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={node.value.url}
            alt={node.value.alt || ''}
            className="rounded-xl w-full my-4"
          />
        )
      }
      return null
    case 'horizontalrule':
      return <hr />
    default:
      // Fallback: if it has children, render them wrapped in a div
      if (children?.length) return <div>{children}</div>
      // If it has a text property we haven't handled yet, render it
      if (node.text) return <>{node.text}</>
      return null
  }
}

export default function RichText({ content, className }: Props) {
  if (!content?.root?.children?.length) return null

  return (
    <div className={cn('rich-text prose max-w-none', className)}>
      {content.root.children.map((node, i) => (
        <RenderNode key={i} node={node} />
      ))}
    </div>
  )
}
