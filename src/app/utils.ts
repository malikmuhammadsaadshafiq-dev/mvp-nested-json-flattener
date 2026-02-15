import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export interface SchemaNode {
  key: string
  path: string
  type: 'string' | 'number' | 'boolean' | 'object' | 'array' | 'null'
  children?: SchemaNode[]
  isArrayItem?: boolean
}

export interface ConversionItem {
  id: string
  name: string
  date: string
  sourceType: 'json' | 'api'
  rowCount: number
  columnCount: number
  status: 'completed' | 'processing' | 'error'
  fileSize: string
}

export function analyzeJSON(data: any, path = ''): SchemaNode[] {
  const nodes: SchemaNode[] = []
  
  if (data === null) {
    return [{ key: 'null', path, type: 'null' }]
  }
  
  if (typeof data !== 'object') {
    return [{ key: String(data).slice(0, 20), path, type: typeof data as any }]
  }
  
  if (Array.isArray(data)) {
    if (data.length === 0) {
      return [{ key: '[]', path, type: 'array' }]
    }
    // Analyze first item as template
    const firstItem = data[0]
    const children = analyzeJSON(firstItem, `${path}[*]`)
    return [{ key: `[${data.length} items]`, path, type: 'array', children, isArrayItem: true }]
  }
  
  for (const [key, value] of Object.entries(data)) {
    const currentPath = path ? `${path}.${key}` : key
    let node: SchemaNode = { key, path: currentPath, type: 'null' }
    
    if (value === null) {
      node.type = 'null'
    } else if (Array.isArray(value)) {
      node.type = 'array'
      if (value.length > 0) {
        node.children = analyzeJSON(value[0], `${currentPath}[*]`)
      }
    } else if (typeof value === 'object') {
      node.type = 'object'
      node.children = analyzeJSON(value, currentPath)
    } else {
      node.type = typeof value as any
    }
    
    nodes.push(node)
  }
  
  return nodes
}

export function flattenJSON(data: any, selectedPaths: string[]): Record<string, any>[] {
  if (!Array.isArray(data)) {
    data = [data]
  }
  
  const rows: Record<string, any>[] = []
  
  for (const item of data) {
    const baseRow: Record<string, any> = {}
    const arrayPaths: { path: string; values: any[] }[] = []
    
    // Collect all values for each path
    for (const path of selectedPaths) {
      const value = getValueAtPath(item, path)
      if (Array.isArray(value) && value.length > 0 && typeof value[0] === 'object') {
        arrayPaths.push({ path, values: value })
      } else if (Array.isArray(value)) {
        baseRow[path] = value.join(', ')
      } else {
        baseRow[path] = value
      }
    }
    
    if (arrayPaths.length === 0) {
      rows.push(baseRow)
    } else {
      // Create rows for each array item combination
      const maxLength = Math.max(...arrayPaths.map(a => a.values.length))
      for (let i = 0; i < maxLength; i++) {
        const row = { ...baseRow }
        for (const { path, values } of arrayPaths) {
          const val = values[i]
          if (typeof val === 'object' && val !== null) {
            Object.entries(val).forEach(([k, v]) => {
              row[`${path}.${k}`] = v
            })
          } else {
            row[path] = val
          }
        }
        rows.push(row)
      }
    }
  }
  
  return rows
}

function getValueAtPath(obj: any, path: string): any {
  const parts = path.replace(/\[\*\]/g, '').split('.').filter(Boolean)
  let current = obj
  
  for (const part of parts) {
    if (current === null || current === undefined) return undefined
    current = current[part]
  }
  
  return current
}

export function generateCSV(rows: Record<string, any>[]): string {
  if (rows.length === 0) return ''
  
  const headers = Object.keys(rows[0])
  const lines: string[] = [headers.join(',')]
  
  for (const row of rows) {
    const values = headers.map(h => {
      const val = row[h]
      if (val === null || val === undefined) return ''
      const str = String(val)
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`
      }
      return str
    })
    lines.push(values.join(','))
  }
  
  return lines.join('\n')
}

export function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  }).format(date)
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}