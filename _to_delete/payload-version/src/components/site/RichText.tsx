import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText as Base, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import Image from 'next/image'
import { relativeUrl } from '@/lib/mediaUrl'

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  upload: ({ node }) => {
    const v = node.value as { url?: string; alt?: string; width?: number; height?: number; mimeType?: string; filename?: string } | number
    if (!v || typeof v === 'number' || !v.url) return null
    if (v.mimeType && !v.mimeType.startsWith('image/')) {
      return (
        <p>
          <a href={v.url} target="_blank" rel="noreferrer">
            Download {v.filename}
          </a>
        </p>
      )
    }
    return <Image src={relativeUrl(v.url)} alt={v.alt || ''} width={v.width || 1200} height={v.height || 800} sizes="(min-width: 900px) 760px, 100vw" />
  },
})

export function RichText({ data, className = 'prose' }: { data?: SerializedEditorState | null | unknown; className?: string }) {
  if (!data) return null
  return <Base data={data as SerializedEditorState} converters={converters} className={className} disableContainer={false} />
}
