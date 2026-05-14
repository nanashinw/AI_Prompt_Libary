# 🚀 AI Prompt Library

> รวม Prompt AI ที่เอาไปใช้ทำงานได้ทันที — Copy → Paste → ใช้งานได้เลยกับ ChatGPT และ Claude

## ✨ Features

- 🌑 Dark mode premium UI (Apple + Notion + Linear inspired)
- 🔍 Real-time search
- 🏷️ Category filter
- 📋 One-click copy with toast notification
- ❤️ Favorite button
- 📱 Mobile-first responsive design
- ⚡ Smooth animations with CSS
- 🌏 Thai language interface

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (icons)

## 📦 Installation

```bash
# 1. Clone or download this folder
cd ai-prompt-library

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open browser
# http://localhost:3000
```

## 🚀 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or push to GitHub and connect to [vercel.com](https://vercel.com) for automatic deployments.

## 📁 Project Structure

```
ai-prompt-library/
├── app/
│   ├── globals.css       # Global styles + animations
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Main page (search, filter, grid)
├── components/
│   ├── Navbar.tsx        # Sticky navigation
│   ├── Hero.tsx          # Hero section
│   ├── PromptCard.tsx    # Prompt card with copy/expand
│   ├── CategoryFilter.tsx # Category pill filters
│   ├── SearchBar.tsx     # Search input
│   ├── Toast.tsx         # Copy notification toast
│   └── Footer.tsx        # Footer with social links
├── lib/
│   ├── prompts.ts        # All prompt data + types
│   └── categoryMeta.tsx  # Category icons/colors
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## ➕ Adding New Prompts

Edit `lib/prompts.ts` and add a new entry to the `PROMPTS` array:

```ts
{
  id: '7',
  title: 'ชื่อ prompt',
  description: 'คำอธิบายสั้นๆ',
  platforms: ['ChatGPT', 'Claude'],
  category: 'Copywriting', // หรือ category อื่น
  prompt: `prompt text ที่นี่`,
}
```

## 🎨 Customization

- **Colors**: Edit `tailwind.config.js` and `app/globals.css`
- **Categories**: Edit `CATEGORIES` in `lib/prompts.ts` and `lib/categoryMeta.tsx`
- **Fonts**: Change import in `app/globals.css`
