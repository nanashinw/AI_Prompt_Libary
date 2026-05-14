'use client'

import { ArrowDown, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background blobs */}
      <div className="glow-blob w-[600px] h-[600px] bg-[#00D4FF] opacity-[0.04] top-[-100px] left-[-200px]" />
      <div className="glow-blob w-[500px] h-[500px] bg-[#7C3AED] opacity-[0.06] bottom-[-100px] right-[-100px]" />
      <div className="glow-blob w-[300px] h-[300px] bg-[#00D4FF] opacity-[0.03] top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(#00D4FF 1px, transparent 1px), linear-gradient(90deg, #00D4FF 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D1117] border border-[#1E2A38] text-xs text-[#4A6080] mb-8 animate-fade-up">
          <Sparkles size={12} className="text-[#00D4FF]" />
          <span>Ready-to-use prompts สำหรับ ChatGPT & Claude</span>
        </div>

        {/* Headline */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight mb-6 animate-fade-up"
          style={{ fontFamily: 'var(--font-display)', animationDelay: '100ms' }}
        >
          รวม Prompt AI
          <br />
          <span className="gradient-text">ที่เอาไปใช้ทำงาน</span>
          <br />
          ได้ทันที
        </h1>

        {/* Subheadline */}
        <p
          className="text-base sm:text-lg md:text-xl text-[#4A6080] max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up"
          style={{ animationDelay: '200ms' }}
        >
          Copy → Paste → ใช้งานได้เลยกับ ChatGPT และ Claude
          <br className="hidden sm:block" />
          <span className="text-[#2A3A50]">ไม่ต้องคิด ไม่ต้องเขียนเอง</span>
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: '300ms' }}
        >
          <a
            href="#prompts"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-medium text-sm bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white hover:opacity-90 hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-[#00D4FF]/10"
          >
            เริ่มใช้งาน
          </a>
          <a
            href="#prompts"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-medium text-sm bg-[#0D1117] border border-[#1E2A38] text-[#E8EDF5] hover:border-[#2A3A50] hover:bg-[#111820] transition-all duration-200"
          >
            ดู Prompt ทั้งหมด →
          </a>
        </div>

        {/* Stats */}
        <div
          className="flex items-center justify-center gap-8 mt-16 animate-fade-up"
          style={{ animationDelay: '400ms' }}
        >
          {[
            { num: '6', label: 'Prompt พร้อมใช้' },
            { num: '5', label: 'หมวดหมู่' },
            { num: '2', label: 'Platform' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl sm:text-3xl text-white mb-1"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {stat.num}+
              </div>
              <div className="text-xs text-[#4A6080]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex justify-center animate-bounce opacity-40">
          <ArrowDown size={18} className="text-[#4A6080]" />
        </div>
      </div>
    </section>
  )
}
