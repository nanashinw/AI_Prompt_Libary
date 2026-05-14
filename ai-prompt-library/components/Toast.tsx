'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

interface ToastProps {
  message: string
  visible: boolean
  onHide: () => void
}

export default function Toast({ message, visible, onHide }: ToastProps) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (visible) {
      setExiting(false)
      const timer = setTimeout(() => {
        setExiting(true)
        setTimeout(onHide, 300)
      }, 2500)
      return () => clearTimeout(timer)
    }
  }, [visible, onHide])

  if (!visible && !exiting) return null

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100]">
      <div
        className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#0D1117] border border-[#1E2A38] shadow-2xl shadow-black/50 ${
          exiting ? 'toast-exit' : 'toast-enter'
        }`}
      >
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#00D4FF]/20 to-[#7C3AED]/20 border border-[#00D4FF]/30 flex items-center justify-center">
          <CheckCircle2 size={14} className="text-[#00D4FF]" />
        </div>
        <span className="text-sm text-white font-medium">{message}</span>
      </div>
    </div>
  )
}
