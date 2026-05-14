'use client'

import { useState, useMemo } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import PromptCard from '@/components/PromptCard'
import CategoryFilter from '@/components/CategoryFilter'
import SearchBar from '@/components/SearchBar'
import Toast from '@/components/Toast'
import Footer from '@/components/Footer'
import { PROMPTS, type Category } from '@/lib/prompts'
import { CATEGORY_META } from '@/lib/categoryMeta'
import { Layers } from 'lucide-react'

export default function Home() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [toast, setToast] = useState({ visible: false, message: '' })

  const filtered = useMemo(() => {
    return PROMPTS.filter((p) => {
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.prompt.toLowerCase().includes(search.toLowerCase())
      const matchesCat = !selectedCategory || p.category === selectedCategory
      return matchesSearch && matchesCat
    })
  }, [search, selectedCategory])

  const showToast = (message: string) => {
    setToast({ visible: true, message })
  }

  const hideToast = () => {
    setToast((t) => ({ ...t, visible: false }))
  }

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />

      {/* Category showcase */}
      <section className="relative py-16 px-4" id="categories">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-2xl sm:text-3xl text-white mb-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              หมวดหมู่ Prompt
            </h2>
            <p className="text-sm text-[#4A6080]">เลือก category ที่ต้องการได้เลย</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {Object.entries(CATEGORY_META).map(([cat, meta]) => {
              const count = PROMPTS.filter((p) => p.category === cat).length
              const isSelected = selectedCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() =>
                    setSelectedCategory(
                      isSelected ? null : (cat as Category)
                    )
                  }
                  className={`p-4 rounded-2xl border text-left transition-all duration-200 hover:-translate-y-0.5 ${
                    isSelected
                      ? `${meta.bg} ${meta.border} shadow-lg`
                      : 'bg-[#0D1117] border-[#1E2A38] hover:border-[#2A3A50]'
                  }`}
                >
                  <div
                    className={`text-2xl mb-2`}
                  >
                    {meta.emoji}
                  </div>
                  <div
                    className={`text-xs font-medium mb-1 ${isSelected ? meta.color : 'text-white'}`}
                  >
                    {cat}
                  </div>
                  <div className="text-[10px] text-[#4A6080]">{count} prompt</div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-[#1E2A38] to-transparent" />
      </div>

      {/* Prompts section */}
      <section id="prompts" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#0D1117] border border-[#1E2A38] flex items-center justify-center">
                <Layers size={16} className="text-[#00D4FF]" />
              </div>
              <div>
                <h2
                  className="text-xl text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Prompt ทั้งหมด
                </h2>
                <p className="text-xs text-[#4A6080] mt-0.5">
                  {filtered.length} prompt{filtered.length !== PROMPTS.length ? ` จาก ${PROMPTS.length}` : ''}
                </p>
              </div>
            </div>
            <SearchBar value={search} onChange={setSearch} />
          </div>

          {/* Category filter pills */}
          <div className="mb-8">
            <CategoryFilter selected={selectedCategory} onChange={setSelectedCategory} />
          </div>

          {/* Cards grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 stagger">
              {filtered.map((prompt) => (
                <PromptCard
                  key={prompt.id}
                  prompt={prompt}
                  onCopy={showToast}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <div className="text-4xl mb-4">🔍</div>
              <p className="text-[#4A6080] text-sm">
                ไม่พบ prompt ที่ค้นหา — ลองคำค้นอื่นดู
              </p>
              <button
                onClick={() => {
                  setSearch('')
                  setSelectedCategory(null)
                }}
                className="mt-4 text-xs text-[#00D4FF] hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl border border-[#1E2A38] bg-[#0D1117] p-8 sm:p-12 text-center">
            {/* Glow */}
            <div className="glow-blob w-64 h-64 bg-[#00D4FF] opacity-[0.05] top-[-50px] left-[-50px]" />
            <div className="glow-blob w-48 h-48 bg-[#7C3AED] opacity-[0.07] bottom-[-30px] right-[-30px]" />

            <div className="relative z-10">
              <h2
                className="text-2xl sm:text-3xl text-white mb-3"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                พร้อมเริ่มใช้ AI ทำงาน?
              </h2>
              <p className="text-sm text-[#4A6080] mb-8 max-w-md mx-auto">
                เลือก prompt ที่ใช่ Copy ไปวางใน ChatGPT หรือ Claude แล้วได้ผลลัพธ์ทันที
              </p>
              <a
                href="#prompts"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-medium text-sm bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white hover:opacity-90 hover:scale-[1.02] transition-all duration-200"
              >
                ดู Prompt ทั้งหมด →
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Toast */}
      <Toast
        message={toast.message}
        visible={toast.visible}
        onHide={hideToast}
      />
    </main>
  )
}
