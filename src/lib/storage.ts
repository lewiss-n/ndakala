import 'server-only'
import fs from 'node:fs/promises'
import path from 'node:path'
import { DATA_DIR } from './config'

/**
 * Where uploaded photos and CVs are kept.
 *  - "disk": DATA_DIR on the server (the Docker /data volume). This is the production setup.
 *  - "blob": Vercel Blob, used automatically when BLOB_READ_WRITE_TOKEN is set (the Vercel demo),
 *    because Vercel's own file system is read-only and wiped between requests.
 * Files keep the same names in both, under "uploads/" (photos) and "private/" (CVs).
 * Blobs are stored as private: visitors only ever reach them through this website's own
 * addresses (/uploads/… for photos, the signed-in admin for CVs), never directly.
 */
export type Folder = 'uploads' | 'private'

export const storageMode = () => (process.env.BLOB_READ_WRITE_TOKEN ? 'blob' : 'disk')

function assertWritable() {
  if (storageMode() === 'disk' && process.env.VERCEL) {
    throw new Error(
      'File storage isn’t set up for this deployment. In Vercel, open the project’s Storage tab, create a Blob store (Private), connect it to the project, then redeploy.',
    )
  }
}

export async function putFile(folder: Folder, name: string, data: Buffer, contentType: string) {
  assertWritable()
  if (storageMode() === 'blob') {
    const { put } = await import('@vercel/blob')
    await put(`${folder}/${name}`, data, { access: 'private', addRandomSuffix: false, allowOverwrite: false, contentType })
    return
  }
  const dir = path.join(/*turbopackIgnore: true*/ DATA_DIR, folder)
  await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(path.join(/*turbopackIgnore: true*/ dir, name), data)
}

/** The file's bytes, or null if there's no such file. Callers check the name's format first. */
export async function getFile(folder: Folder, name: string): Promise<Buffer | null> {
  if (storageMode() === 'blob') {
    try {
      const { get } = await import('@vercel/blob')
      const res = await get(`${folder}/${name}`, { access: 'private' })
      if (!res || res.statusCode !== 200) return null
      return Buffer.from(await new Response(res.stream).arrayBuffer())
    } catch {
      return null
    }
  }
  return fs.readFile(path.join(/*turbopackIgnore: true*/ DATA_DIR, folder, name)).catch(() => null)
}
