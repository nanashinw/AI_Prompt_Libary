import { PenLine, Video, BookOpen, BarChart3, Lightbulb } from 'lucide-react'
import type { Category } from '@/lib/prompts'

export const CATEGORY_META: Record<
  Category,
  { icon: React.ReactNode; color: string; bg: string; border: string; emoji: string }
> = {
  Copywriting: {
    icon: <PenLine size={18} />,
    emoji: '✍️',
    color: 'text-[#00D4FF]',
    bg: 'bg-[#00D4FF]/10',
    border: 'border-[#00D4FF]/20',
  },
  'Content Creation': {
    icon: <Lightbulb size={18} />,
    emoji: '💡',
    color: 'text-[#F59E0B]',
    bg: 'bg-[#F59E0B]/10',
    border: 'border-[#F59E0B]/20',
  },
  'Video Editing': {
    icon: <Video size={18} />,
    emoji: '🎬',
    color: 'text-[#EC4899]',
    bg: 'bg-[#EC4899]/10',
    border: 'border-[#EC4899]/20',
  },
  'Book Summary': {
    icon: <BookOpen size={18} />,
    emoji: '📚',
    color: 'text-[#10B981]',
    bg: 'bg-[#10B981]/10',
    border: 'border-[#10B981]/20',
  },
  'Dashboard & Analytics': {
    icon: <BarChart3 size={18} />,
    emoji: '📊',
    color: 'text-[#7C3AED]',
    bg: 'bg-[#7C3AED]/10',
    border: 'border-[#7C3AED]/20',
  },
}
