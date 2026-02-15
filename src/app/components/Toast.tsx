'use client'

import { useEffect } from 'react'
import { CheckCircle, XCircle, X } from 'lucide-react'
import { cn } from '../utils'

interface ToastProps {
  message: string
  type?: 'success' | 'error'
  onClose: () => void
  duration?: number
}

export function Toast({ message, type = 'success', onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  return (
    <div 
      className={cn(
        "fixed bottom-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg border-4 border-black shadow-neo-sm",
        "animate-in slide-in-from-bottom-2 fade-in duration-200",
        type === 'success' ? "bg-white" : "bg-white"
      )}
    >
      {type === 'success' ? (
        <CheckCircle className="w-5 h-5 text-color-success" />
      ) : (
        <XCircle className="w-5 h-5 text-color-error" />
      )}
      <span className="text-sm font-medium text-text-primary">{message}</span>
      <button 
        onClick={onClose}
        className="ml-2 p-1 hover:bg-bg-hover rounded interactive"
      >
        <X className="w-4 h-4 text-text-secondary" />
      </button>
    </div>
  )
}