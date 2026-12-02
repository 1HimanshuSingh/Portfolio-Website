import { writeFileSync } from 'node:fs'

const lines = [
  'Himanshu Singh',
  'Full Stack Developer | Java Backend Engineer',
  'himanshusingh200320@gmail.com',
  '',
  'PLACEHOLDER RESUME',
  'Replace this file with your real one-page resume.',
  'Put your PDF at: public/Himanshu-Singh-Resume.pdf',
]

const escape = (s) => s.replace(/([\\()])/g, '\\$1')

let stream = 'BT\n/F1 20 Tf\n72 760 Td\n'
lines.forEach((line, i) => {
  if (i === 0) {
    stream += `(${escape(line)}) Tj\n`
  } else {
    stream += `/F1 12 Tf\n0 -28 Td\n(${escape(line)}) Tj\n`
  }
})
stream += 'ET'

const objects = []
objects[1] = '<< /Type /Catalog /Pages 2 0 R >>'
objects[2] = '<< /Type /Pages /Kids [3 0 R] /Count 1 >>'
objects[3] =
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] ' +
  '/Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>'
objects[4] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
objects[5] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'

let pdf = '%PDF-1.4\n'
const offsets = [0]
for (let i = 1; i <= 5; i++) {
  offsets[i] = pdf.length
  pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`
}

const xrefStart = pdf.length
pdf += 'xref\n'
pdf += `0 ${6}\n`
pdf += '0000000000 65535 f \n'
for (let i = 1; i <= 5; i++) {
  pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
}
pdf += `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`

writeFileSync('public/Himanshu-Singh-Resume.pdf', pdf, 'latin1')
console.log('Placeholder PDF written, bytes:', pdf.length)