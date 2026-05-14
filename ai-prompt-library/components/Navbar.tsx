'use client'

import { useState, useEffect } from 'react'
import { Zap, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080C12]/90 backdrop-blur-xl border-b border-[#1E2A38]/60'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <Zap size={16} className="text-white" />
            </div>
            <span
              className="font-display text-lg text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              PromptLib
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="#prompts"
              className="text-sm text-[#4A6080] hover:text-white transition-colors duration-200"
            >
              Prompts
            </a>
            <a
              href="#categories"
              className="text-sm text-[#4A6080] hover:text-white transition-colors duration-200"
            >
              Categories
            </a>
            <a
              href="#prompts"
              className="text-sm px-4 py-2 rounded-lg bg-gradient-to-r from-[#00D4FF]/10 to-[#7C3AED]/10 border border-[#00D4FF]/20 text-[#00D4FF] hover:border-[#00D4FF]/40 hover:bg-[#00D4FF]/15 transition-all duration-200"
            >
              เริ่มใช้งาน
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-[#4A6080] hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0D1117]/95 backdrop-blur-xl border-b border-[#1E2A38]">
          <div className="px-4 py-4 space-y-3">
            <a
              href="#prompts"
              className="block text-sm text-[#4A6080] hover:text-white transition-colors py-2"
              onClick={() => setMobileOpen(false)}
            >
              Prompts
            </a>
            <a
              href="#categories"
              className="block text-sm text-[#4A6080] hover:text-white transition-colors py-2"
              onClick={() => setMobileOpen(false)}
            >
              Categories
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
