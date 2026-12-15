import { NextResponse } from 'next/server'
import { isAdmin } from '@/lib/auth'
import { imageUrl, saveImageFile } from '@/lib/files'

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 })
  const file = (await req.formData().catch(() => null))?.get('file')
  if (!(file instanceof File)) return NextResponse.json({ error: 'No photo received.' }, { status: 400 })
  try {
    const filename = await saveImageFile(file)
    return NextResponse.json({ filename, url: imageUrl(filename) })
  } catch (e) {
    const msg = e instanceof Error ? e.message : ''
    return NextResponse.json({ error: msg.startsWith('Please') || msg.startsWith('Photos') ? msg : 'That photo couldn’t be used. Try a different one.' }, { status: 400 })
  }
}
