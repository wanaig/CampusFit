import * as XLSX from 'xlsx'
import { saveAs } from 'file-saver'

export function exportExcel(headers, data, filename = 'export.xlsx') {
  const ws = XLSX.utils.json_to_sheet(data, { header: headers.map(h => h.key) })
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')
  ws['!cols'] = headers.map(h => ({ wch: h.width || 18 }))
  headers.forEach((h, i) => {
    const cell = XLSX.utils.encode_cell({ r: 0, c: i })
    ws[cell].v = h.label
  })
  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' })
  saveAs(new Blob([wbout], { type: 'application/octet-stream' }), filename)
}
