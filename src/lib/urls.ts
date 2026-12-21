/** Address of an uploaded photo (safe to use in browser code). */
export const imageUrl = (name: string | null | undefined, size: 'lg' | 'sm' = 'lg') =>
  !name ? '' : name.startsWith('/') ? name : `/uploads/${size === 'sm' ? name.replace('.webp', '-sm.webp') : name}`
