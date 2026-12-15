/** Builds Payload rich text from plain paragraphs, headings and bullet lists. */
type Block = string | { h: 2 | 3; text: string } | { ul: readonly string[] }

const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })
const base = { direction: 'ltr' as const, format: '' as const, indent: 0, version: 1 }

export function rich(...blocks: Block[]) {
  return {
    root: {
      type: 'root',
      ...base,
      children: blocks.map((b) => {
        if (typeof b === 'string') return { type: 'paragraph', ...base, textFormat: 0, textStyle: '', children: [text(b)] }
        if ('h' in b) return { type: 'heading', tag: `h${b.h}`, ...base, children: [text(b.text)] }
        return {
          type: 'list',
          listType: 'bullet',
          tag: 'ul',
          start: 1,
          ...base,
          children: b.ul.map((li, i) => ({ type: 'listitem', value: i + 1, ...base, children: [text(li)] })),
        }
      }),
    },
  }
}
