import { Fragment, type ReactNode } from 'react'

/**
 * Renders an assistant reply. Handles the bits of Markdown chat models tend
 * to use (paragraphs, bullet and numbered lists, headings, bold, links)
 * without injecting HTML. Only http(s) and mailto links become anchors.
 */
const INLINE =
  /\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)|(https?:\/\/[^\s<]*[^\s<.,;:!?)\]'"])|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|\*\*([^*]+)\*\*/g

const linkClass = 'font-medium underline underline-offset-2 break-words'

function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(INLINE)) {
    const index = match.index ?? 0
    if (index > last) out.push(text.slice(last, index))
    const [whole, label, labelledHref, bareUrl, email, bold] = match
    if (label && labelledHref) {
      out.push(
        <a key={index} href={labelledHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
        </a>,
      )
    } else if (bareUrl) {
      out.push(
        <a key={index} href={bareUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {bareUrl}
        </a>,
      )
    } else if (email) {
      out.push(
        <a key={index} href={`mailto:${email}`} className={linkClass}>
          {email}
        </a>,
      )
    } else if (bold) {
      out.push(<strong key={index}>{bold}</strong>)
    } else {
      out.push(whole)
    }
    last = index + whole.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

type Block = { kind: 'p' | 'h'; lines: string[] } | { kind: 'ul' | 'ol'; items: string[] }

const BULLET = /^\s*[-*•]\s+(.*)$/
const NUMBERED = /^\s*\d+[.)]\s+(.*)$/
const HEADING = /^\s*#{1,6}\s+(.*)$/

function toBlocks(text: string): Block[] {
  const blocks: Block[] = []
  for (const line of text.replace(/\r\n/g, '\n').split('\n')) {
    const previous = blocks.at(-1)
    const bullet = BULLET.exec(line)
    const numbered = NUMBERED.exec(line)
    const heading = HEADING.exec(line)

    if (!line.trim()) {
      blocks.push({ kind: 'p', lines: [] })
    } else if (bullet || numbered) {
      const kind = bullet ? 'ul' : 'ol'
      const item = (bullet ?? numbered)![1]
      if (previous?.kind === kind) previous.items.push(item)
      else blocks.push({ kind, items: [item] })
    } else if (heading) {
      blocks.push({ kind: 'h', lines: [heading[1]] })
    } else if (previous?.kind === 'p') {
      previous.lines.push(line)
    } else {
      blocks.push({ kind: 'p', lines: [line] })
    }
  }
  return blocks.filter((block) => ('lines' in block ? block.lines.length > 0 : true))
}

export function ChatText({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-2">
      {toBlocks(text).map((block, i) => {
        if ('items' in block) {
          const List = block.kind
          return (
            <List key={i} className={block.kind === 'ul' ? 'list-disc pl-5' : 'list-decimal pl-5'}>
              {block.items.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ))}
            </List>
          )
        }
        const content = block.lines.map((line, j) => (
          <Fragment key={j}>
            {j > 0 && <br />}
            {renderInline(line)}
          </Fragment>
        ))
        return block.kind === 'h' ? (
          <p key={i} className="font-semibold">
            {content}
          </p>
        ) : (
          <p key={i}>{content}</p>
        )
      })}
    </div>
  )
}
