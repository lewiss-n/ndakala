import Image from 'next/image'
import type { Media } from '@/payload-types'
import { relativeUrl } from '@/lib/mediaUrl'

type Props = {
  media?: number | Media | null
  sizes?: string
  priority?: boolean
  className?: string
  fallbackAlt?: string
}

/** Renders an uploaded image at the right size for the screen. */
export function Img({ media, sizes = '100vw', priority, className, fallbackAlt = '' }: Props) {
  if (!media || typeof media === 'number' || !media.url) return null
  const { url, alt, width, height, focalX, focalY } = media
  return (
    <Image
      src={relativeUrl(url)}
      alt={alt || fallbackAlt}
      width={width || 1600}
      height={height || 1000}
      sizes={sizes}
      priority={priority}
      className={className}
      style={{ objectPosition: `${focalX ?? 50}% ${focalY ?? 50}%` }}
    />
  )
}
