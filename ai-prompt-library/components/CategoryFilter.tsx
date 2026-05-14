'use client'

import { CATEGORIES, type Category } from '@/lib/prompts'
import { CATEGORY_META } from '@/lib/categoryMeta'

interface CategoryFilterProps {
  selected: Category | null
  onChange: (cat: Category | null) => void
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div
      id="categories"
      className="flex items-center gap-2 flex-wrap"
    >
      <button
        onClick={() => onChange(null)}
        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
          selected === null
            ? 'cat-pill-active'
            : 'bg-[#0D1117] border-[#1E2A38] text-[#4A6080] hover:border-[#2A3A50] hover:text-white'
        }`}
      >
        ทั้งหมด
      </button>
      {CATEGORIES.map((cat) => {
        const meta = CATEGORY_META[cat]
        const isActive = selected === cat
        return (
          <button
            key={cat}
            onClick={() => onChange(isActive ? null : cat)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
              isActive
                ? `${meta.bg} ${meta.border} ${meta.color}`
                : 'bg-[#0D1117] border-[#1E2A38] text-[#4A6080] hover:border-[#2A3A50] hover:text-white'
            }`}
          >
            <span>{meta.emoji}</span>
            {cat}
          </button>
        )
      })}
    </div>
  )
}
