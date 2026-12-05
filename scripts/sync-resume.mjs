import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(process.cwd())
const sourceDir = join(root, 'resume')
const publicDir = join(root, 'public')
const target = join(publicDir, 'Himanshu-Singh-Resume.pdf')

if (!existsSync(sourceDir)) {
  console.log('[sync-resume] No "resume/" folder found — keeping existing resume.')
  process.exit(0)
}

const pdfs = readdirSync(sourceDir)
  .filter((f) => f.toLowerCase().endsWith('.pdf'))
  .map((f) => ({ file: f, mtime: statSync(join(sourceDir, f)).mtimeMs }))
  .sort((a, b) => b.mtime - a.mtime)

if (pdfs.length === 0) {
  console.log('[sync-resume] No PDF files in "resume/" — keeping existing resume.')
  process.exit(0)
}

const newest = pdfs[0]
mkdirSync(publicDir, { recursive: true })
copyFileSync(join(sourceDir, newest.file), target)
console.log(`[sync-resume] Using "${newest.file}" -> public/Himanshu-Singh-Resume.pdf`)