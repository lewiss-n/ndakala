import path from 'node:path'

/** Where uploaded files live. In Docker this is the /data volume. */
export const DATA_DIR = process.env.DATA_DIR || path.join(/*turbopackIgnore: true*/ process.cwd(), 'data')
export const UPLOAD_DIR = path.join(/*turbopackIgnore: true*/ DATA_DIR, 'uploads')
/** CVs: never served publicly, only to a signed-in admin. */
export const PRIVATE_DIR = path.join(/*turbopackIgnore: true*/ DATA_DIR, 'private')
