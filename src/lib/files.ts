import 'server-only'
import crypto from 'node:crypto'
import sharp from 'sharp'
import { getFile, putFile } from './storage'

// One image at a time keeps memory low on a small VPS.
sharp.concurrency(1)
sharp.cache({ memory: 32, files: 0, items: 50 })

export const MAX_IMAGE_BYTES = 12 * 1024 * 1024
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'image/heic', 'image/heif']
export const IMAGE_RE = /^[a-f0-9]{24}(-sm)?\.webp$/

let queue: Promise<unknown> = Promise.resolve()
function oneAtATime<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task)
  queue = run.catch(() => undefined)
  return run
}

/** Saves a 1800px image and a 720px thumbnail as WebP. Returns the file name. */
export async function saveImage(input: Buffer): Promise<string> {
  const id = crypto.randomBytes(12).toString('hex')
  const { large, small } = await oneAtATime(async () => {
    const large = await sharp(input, { failOn: 'error' })
      .rotate()
      .resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer()
    const small = await sharp(large).resize({ width: 720, height: 720, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toBuffer()
    return { large, small }
  })
  await Promise.all([putFile('uploads', `${id}.webp`, large, 'image/webp'), putFile('uploads', `${id}-sm.webp`, small, 'image/webp')])
  return `${id}.webp`
}

export async function saveImageFile(file: File) {
  if (!IMAGE_TYPES.includes(file.type)) throw new Error('Please choose a JPG, PNG or WebP photo.')
  if (file.size > MAX_IMAGE_BYTES) throw new Error('Photos must be 12 MB or smaller.')
  return saveImage(Buffer.from(await file.arrayBuffer()))
}

export async function readUpload(name: string) {
  if (!IMAGE_RE.test(name)) return null
  return getFile('uploads', name)
}

export { imageUrl } from './urls'

// ---- CVs ----

const CV_TYPES: Record<string, string> = {
  'application/pdf': 'pdf',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
}
export const CV_RE = /^[a-f0-9]{24}\.(pdf|docx?)$/
// Vercel (the demo) accepts at most 4.5 MB per request, so CVs are capped lower there.
export const MAX_CV_MB = process.env.VERCEL ? 4 : 8
export const MAX_CV_BYTES = MAX_CV_MB * 1024 * 1024

export async function saveCv(file: File) {
  const ext = CV_TYPES[file.type] || (/\.(pdf|docx?)$/i.exec(file.name)?.[1].toLowerCase() ?? '')
  if (!ext) throw new Error('Please attach your CV as a PDF or Word document.')
  if (file.size > MAX_CV_BYTES) throw new Error(`Your CV must be ${MAX_CV_MB} MB or smaller.`)
  const buf = Buffer.from(await file.arrayBuffer())
  const magicOk = ext === 'pdf' ? buf.subarray(0, 4).toString() === '%PDF' : ext === 'docx' ? buf[0] === 0x50 && buf[1] === 0x4b : buf[0] === 0xd0 && buf[1] === 0xcf
  if (!magicOk) throw new Error('That file doesn’t look like a PDF or Word document.')
  const name = `${crypto.randomBytes(12).toString('hex')}.${ext}`
  await putFile('private', name, buf, 'application/octet-stream')
  return name
}

export async function readCv(name: string) {
  if (!CV_RE.test(name)) return null
  return getFile('private', name)
}
