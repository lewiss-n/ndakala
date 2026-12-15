import { dropEmptySections } from '@/lib/tidy'
import Image from 'next/image'

type Props = { src?: string | null; alt?: string; sizes?: string; priority?: boolean; className?: string; width?: number; height?: number }

/** An image from /public or an uploaded photo, sized for the screen. */
export function Img({ src, alt = '', sizes = '100vw', priority, className, width = 1600, height = 1000 }: Props) {
  if (!src) return null
  return <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} className={className} />
}

/** Article HTML (already cleaned when it was saved; empty sections saved earlier are hidden). */
export function Prose({ html, className = '' }: { html: string; className?: string }) {
  return <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: dropEmptySections(html) }} />
}
