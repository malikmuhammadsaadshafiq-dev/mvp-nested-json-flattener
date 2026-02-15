'use client'

import { useState, useRef } from 'react'
import { Upload, FileJson, X } from 'lucide-react'
import { cn } from '../utils'

interface FileUploadProps {
  onFileSelect: (file: File) => void
  accept?: string
  maxSize?: number // in MB
}

export function FileUpload({ onFileSelect, accept = '.json', maxSize = 10 }: FileUploadProps) {
  const [isDragActive, setIsDragActive] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const validateFile = (file: File): boolean => {
    setError(null)
    
    if (file.size > maxSize * 1024 * 1024) {
      setError(`File too large. Max size is ${maxSize}MB`)
      return false
    }
    
    if (!file.name.endsWith('.json') && accept === '.json') {
      setError('Please upload a JSON file')
      return false
    }
    
    return true
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true)
    } else if (e.type === 'dragleave') {
      setIsDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (validateFile(file)) {
        onFileSelect(file)
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      if (validateFile(file)) {
        onFileSelect(file)
      }
    }
  }

  const handleClick = () => {
    inputRef.current?.click()
  }

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleClick}
        className={cn(
          "relative border-4 border-dashed rounded-lg p-8 text-center cursor-pointer interactive",
          "bg-bg-raised",
          isDragActive 
            ? "border-neo-accent bg-neo-accent/10 shadow-neo-sm" 
            : "border-border-default hover:border-border-strong"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          className="hidden"
        />
        
        <div className="flex flex-col items-center gap-3">
          <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center border-4 border-black shadow-neo-sm",
            isDragActive ? "bg-neo-accent" : "bg-white"
          )}>
            {isDragActive ? (
              <Upload className="w-5 h-5 text-white" />
            ) : (
              <FileJson className="w-5 h-5 text-text-secondary" />
            )}
          </div>
          
          <div>
            <p className="text-sm font-medium text-text-primary">
              Drop your JSON file here
            </p>
            <p className="text-xs text-text-tertiary mt-1">
              or click to browse (max {maxSize}MB)
            </p>
          </div>
        </div>
      </div>
      
      {error && (
        <div className="mt-3 flex items-center gap-2 text-sm text-color-error">
          <X className="w-4 h-4" />
          {error}
        </div>
      )}
    </div>
  )
}