import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Prompt Library — รวม Prompt พร้อมใช้งาน',
  description: 'รวม Prompt AI ที่เอาไปใช้ทำงานได้ทันที — Copy → Paste → ใช้งานได้เลยกับ ChatGPT และ Claude',
  keywords: 'AI prompt, ChatGPT prompt, Claude prompt, copywriting, content creation',
  openGraph: {
    title: 'AI Prompt Library',
    description: 'รวม Prompt AI ที่เอาไปใช้ทำงานได้ทันที',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th" className="dark">
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
