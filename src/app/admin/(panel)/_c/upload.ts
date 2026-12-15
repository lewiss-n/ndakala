'use client'

/** Shrinks a phone photo in the browser (max 2400px, JPEG), then uploads it. Returns the stored file name and its address. */
export async function uploadPhoto(file: File): Promise<{ filename: string; url: string }> {
  const body = new FormData()
  body.append('file', await shrink(file))
  const res = await fetch('/api/admin/upload', { method: 'POST', body })
  const data = await res.json().catch(() => ({}))
  if (res.status === 413) throw new Error('This photo is too large. Try a smaller one.')
  if (!res.ok) throw new Error(data.error || 'Upload failed. Please try again.')
  return data
}

async function shrink(file: File): Promise<File> {
  if (file.type === 'image/gif') return file
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    return file
  }
  try {
    const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height))
    if (scale === 1 && file.size <= 1.5 * 1024 * 1024) return file
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    const ctx = canvas.getContext('2d')
    if (!ctx) return file
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', 0.86))
    if (!blob || blob.size >= file.size) return file
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' })
  } finally {
    bitmap.close()
  }
}
