'use client'

import { useState } from 'react'
import { Copy, Check, ChevronDown, ChevronUp, Heart } from 'lucide-react'
import type { Prompt } from '@/lib/prompts'
import { CATEGORY_META } from '@/lib/categoryMeta'

interface PromptCardProps {
  prompt: Prompt
  onCopy: (text: string) => void
}

export default function PromptCard({ prompt, onCopy }: PromptCardProps) {
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [favorited, setFavorited] = useState(false)

  const meta = CATEGORY_META[prompt.category]

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.prompt)
      setCopied(true)
      onCopy('Copied! 🎉 นำไปใช้งานได้เลย')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback
      const el = document.createElement('textarea')
      el.value = prompt.prompt
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      onCopy('Copied! 🎉 นำไปใช้งานได้เลย')
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div
      className="relative group rounded-2xl bg-[#0D1117] border border-[#1E2A38] overflow-hidden card-shimmer transition-all duration-300 hover:border-[#2A3A50] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/40"
    >
      {/* Top accent line */}
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${meta.color.replace('text-', 'via-')} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            {/* Category + platforms */}
            <div className="flex items-center flex-wrap gap-2 mb-3">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${meta.bg} ${meta.color} ${meta.border} border`}
              >
                <span>{meta.emoji}</span>
                {prompt.category}
              </span>
              {prompt.platforms.map((p) => (
                <span
                  key={p}
                  className="px-2 py-1 rounded-md text-xs text-[#4A6080] bg-[#111820] border border-[#1E2A38]"
                >
                  {p}
                </span>
              ))}
            </div>

            {/* Title */}
            <h3
              className="text-base font-medium text-white leading-snug"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {prompt.title}
            </h3>

            {/* Description */}
            <p className="text-sm text-[#4A6080] mt-1.5 leading-relaxed">
              {prompt.description}
            </p>
          </div>

          {/* Favorite */}
          <button
            onClick={() => setFavorited(!favorited)}
            className={`p-2 rounded-lg transition-all duration-200 flex-shrink-0 ${
              favorited
                ? 'text-[#EC4899] bg-[#EC4899]/10'
                : 'text-[#2A3A50] hover:text-[#EC4899] hover:bg-[#EC4899]/5'
            }`}
          >
            <Heart size={16} fill={favorited ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Prompt preview / full */}
        <div className={`overflow-hidden transition-all duration-300 ${expanded ? 'max-h-[500px]' : 'max-h-[120px]'}`}>
          <div className="prompt-code">
            {prompt.prompt}
          </div>
        </div>

        {/* Gradient fade when collapsed */}
        {!expanded && (
          <div className="h-8 -mt-8 bg-gradient-to-t from-[#0D1117] to-transparent relative z-10 pointer-events-none" />
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 mt-4">
          <button
            onClick={handleCopy}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              copied
                ? 'bg-[#10B981]/15 border border-[#10B981]/30 text-[#10B981]'
                : 'bg-gradient-to-r from-[#00D4FF]/10 to-[#7C3AED]/10 border border-[#00D4FF]/20 text-[#00D4FF] hover:border-[#00D4FF]/40 hover:from-[#00D4FF]/15 hover:to-[#7C3AED]/15'
            }`}
          >
            {copied ? (
              <>
                <Check size={14} />
                Copied!
              </>
            ) : (
              <>
                <Copy size={14} />
                Copy Prompt
              </>
            )}
          </button>

          <button
            onClick={() => setExpanded(!expanded)}
            className="px-3 py-2.5 rounded-xl text-sm text-[#4A6080] bg-[#111820] border border-[#1E2A38] hover:text-white hover:border-[#2A3A50] transition-all duration-200 flex items-center gap-1.5"
          >
            {expanded ? (
              <>
                <ChevronUp size={14} />
                ย่อ
              </>
            ) : (
              <>
                <ChevronDown size={14} />
                ขยาย
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
