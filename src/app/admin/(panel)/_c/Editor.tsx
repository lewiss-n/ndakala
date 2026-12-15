'use client'
import { useEffect, useRef, useState } from 'react'
import { uploadPhoto } from './upload'

const ALLOWED = new Set(['P', 'H2', 'H3', 'STRONG', 'B', 'EM', 'I', 'U', 'UL', 'OL', 'LI', 'A', 'BLOCKQUOTE', 'BR', 'IMG', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD'])

/** Removes fonts, colours and layout from pasted text (Word, websites, emails), keeping only simple formatting. */
function cleanPaste(html: string) {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const walk = (el: Element) => {
    for (const child of Array.from(el.children)) {
      walk(child)
      if (!ALLOWED.has(child.tagName)) {
        if (['STYLE', 'SCRIPT', 'META', 'LINK', 'TITLE', 'XML'].includes(child.tagName)) child.remove()
        else if (/^H[1456]$/.test(child.tagName)) {
          const h = doc.createElement(child.tagName === 'H1' ? 'h2' : 'h3')
          h.innerHTML = child.innerHTML
          child.replaceWith(h)
        } else child.replaceWith(...Array.from(child.childNodes))
        continue
      }
      for (const a of Array.from(child.attributes)) if (!(child.tagName === 'A' && a.name === 'href') && !(child.tagName === 'IMG' && a.name === 'src')) child.removeAttribute(a.name)
      if (child.tagName === 'IMG' && !child.getAttribute('src')?.startsWith('/uploads/')) child.remove()
    }
  }
  walk(doc.body)
  return doc.body.innerHTML
}

type Cmd = { label: string; title: string; run: () => void; active?: () => boolean }

/**
 * A very small writing box: headings, bold, italic, lists, quotes, links and photos.
 * No fonts, colours or sizes, so articles always match the website.
 */
export function Editor({ name, initial = '', placeholder, invalid }: { name: string; initial?: string; placeholder?: string; invalid?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const photo = useRef<HTMLInputElement>(null)
  const [html, setHtml] = useState(initial)
  const [busy, setBusy] = useState(false)
  const [, force] = useState(0)
  // The toolbar's on/off state reads the browser's selection, which doesn't exist while the
  // page is prepared on the server, so it is only read once the page is running in the browser.
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (box.current) box.current.innerHTML = initial
    document.execCommand('defaultParagraphSeparator', false, 'p')
    const onSel = () => force((n) => n + 1)
    document.addEventListener('selectionchange', onSel)
    return () => document.removeEventListener('selectionchange', onSel)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const sync = () => setHtml(box.current?.innerHTML ?? '')
  const exec = (cmd: string, value?: string) => {
    box.current?.focus()
    document.execCommand(cmd, false, value)
    sync()
  }
  const block = (tag: string) => {
    const current = (document.queryCommandValue('formatBlock') || '').toLowerCase()
    exec('formatBlock', current === tag ? 'p' : tag)
  }
  const isBlock = (tag: string) => (document.queryCommandValue('formatBlock') || '').toLowerCase() === tag

  const cmds: Cmd[] = [
    { label: 'Heading', title: 'Make this line a heading', run: () => block('h2'), active: () => isBlock('h2') },
    { label: 'Subheading', title: 'Make this line a smaller heading', run: () => block('h3'), active: () => isBlock('h3') },
    { label: 'B', title: 'Bold', run: () => exec('bold'), active: () => document.queryCommandState('bold') },
    { label: 'I', title: 'Italic', run: () => exec('italic'), active: () => document.queryCommandState('italic') },
    { label: '• List', title: 'Bullet list', run: () => exec('insertUnorderedList'), active: () => document.queryCommandState('insertUnorderedList') },
    { label: '1. List', title: 'Numbered list', run: () => exec('insertOrderedList'), active: () => document.queryCommandState('insertOrderedList') },
    { label: '“ Quote', title: 'Quote', run: () => block('blockquote'), active: () => isBlock('blockquote') },
    {
      label: 'Link',
      title: 'Turn the selected words into a link',
      run: () => {
        const sel = window.getSelection()
        if (!sel || sel.isCollapsed) return alert('First select the words you want to turn into a link.')
        const url = prompt('Paste the web address (for example https://www.kra.go.ke)')
        if (!url) return
        exec('createLink', /^(https?:|mailto:|\/)/.test(url) ? url : `https://${url}`)
      },
    },
  ]

  async function addPhoto(file?: File) {
    if (!file) return
    setBusy(true)
    try {
      const { url } = await uploadPhoto(file)
      exec('insertHTML', `<img src="${url}" alt=""><p><br></p>`)
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Upload failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={`editor${invalid ? ' is-invalid' : ''}`}>
      <div className="editor__bar" role="toolbar" aria-label="Formatting">
        {cmds.map((c) => (
          <button
            key={c.label}
            type="button"
            title={c.title}
            className={`editor__btn${mounted && c.active?.() ? ' is-on' : ''}${c.label === 'B' ? ' b' : c.label === 'I' ? ' i' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={c.run}
          >
            {c.label}
          </button>
        ))}
        <button type="button" className="editor__btn" title="Add a photo inside the article" onMouseDown={(e) => e.preventDefault()} onClick={() => photo.current?.click()} disabled={busy}>
          {busy ? 'Uploading…' : '+ Photo'}
        </button>
        <input ref={photo} type="file" accept="image/*" hidden onChange={(e) => { addPhoto(e.target.files?.[0]); e.target.value = '' }} />
      </div>
      <div
        ref={box}
        className="editor__box prose"
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        data-placeholder={placeholder}
        data-empty={!html.replace(/<[^>]+>/g, '').trim() && !html.includes('<img') ? 'true' : 'false'}
        onInput={sync}
        onBlur={sync}
        onPaste={(e) => {
          const pasted = e.clipboardData.getData('text/html')
          if (!pasted) return // plain text pastes fine on its own
          e.preventDefault()
          exec('insertHTML', cleanPaste(pasted))
        }}
      />
      <input type="hidden" name={name} value={html} />
    </div>
  )
}
