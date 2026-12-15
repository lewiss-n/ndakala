import type { Block } from '@/content/firm'

/** Renders the simple text blocks used in the firm content (paragraphs, headings, bullet lists). */
export function TextBlocks({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className="prose">
      {blocks.map((b, i) =>
        typeof b === 'string' ? <p key={i}>{b}</p> : 'h' in b ? (b.h === 2 ? <h2 key={i}>{b.text}</h2> : <h3 key={i}>{b.text}</h3>) : <ul key={i}>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>,
      )}
    </div>
  )
}
