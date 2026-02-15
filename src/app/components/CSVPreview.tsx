'use client'

import { Download, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { cn, downloadFile } from '../utils'

interface CSVPreviewProps {
  data: Record<string, any>[]
  onDownload: () => void
}

export function CSVPreview({ data, onDownload }: CSVPreviewProps) {
  const [copied, setCopied] = useState(false)
  
  if (data.length === 0) return null
  
  const headers = Object.keys(data[0])
  const displayData = data.slice(0, 100) // Limit preview
  
  const handleCopy = async () => {
    const csvContent = headers.join(',') + '\n' + 
      data.map(row => headers.map(h => {
        const val = row[h]
        if (val === null || val === undefined) return ''
        const str = String(val)
        if (str.includes(',') || str.includes('"')) return `"${str.replace(/"/g, '""')}"`
        return str
      }).join(',')).join('\n')
    
    await navigator.clipboard.writeText(csvContent)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="border-4 border-black bg-white shadow-neo rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b-4 border-black bg-bg-base">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide">Preview</h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Showing {displayData.length} of {data.length} rows
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium border-2 border-black hover:bg-bg-hover interactive rounded"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            onClick={onDownload}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold uppercase bg-neo-accent text-white border-2 border-black shadow-neo-sm hover:translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0 interactive rounded"
          >
            <Download className="w-3.5 h-3.5" />
            Download CSV
          </button>
        </div>
      </div>
      
      <div className="overflow-auto max-h-96">
        <table className="w-full text-sm">
          <thead className="bg-bg-raised sticky top-0 z-10">
            <tr>
              {headers.map((header) => (
                <th 
                  key={header}
                  className="text-left px-3 py-2 font-semibold text-text-primary border-b-2 border-black whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayData.map((row, idx) => (
              <tr 
                key={idx}
                className={cn(
                  "border-b border-border-default",
                  idx % 2 === 0 ? "bg-white" : "bg-bg-base"
                )}
              >
                {headers.map((header) => (
                  <td 
                    key={header}
                    className="px-3 py-2 text-text-secondary whitespace-nowrap font-tabular max-w-xs truncate"
                  >
                    {row[header] === null || row[header] === undefined ? '-' : String(row[header])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}