const fs = require('fs')
const pdf = require('pdf-parse')
const file = 'C:/Users/Hp/Downloads/RRB Station Master/RRB-Station-Master-CEN-08-2026-ExamPattern-Syllabus.pdf'
pdf(fs.readFileSync(file)).then((data) => {
  fs.writeFileSync('D:/exams/_syllabus_pdf_text.txt', data.text, 'utf8')
  console.log('pages', data.numpages, 'chars', data.text.length)
}).catch((e) => { console.error(e); process.exit(1) })
