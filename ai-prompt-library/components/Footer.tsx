import { Zap, Twitter, Github, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-[#1E2A38]">
      {/* Glow top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] flex items-center justify-center">
                <Zap size={14} className="text-white" />
              </div>
              <span
                className="text-base text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                PromptLib
              </span>
            </div>
            <p className="text-sm text-[#4A6080] max-w-xs">
              Built for Creators, Founders & AI Workers
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-6 text-sm text-[#4A6080]">
              <a href="#" className="hover:text-white transition-colors">Prompts</a>
              <a href="#" className="hover:text-white transition-colors">Categories</a>
              <a href="#" className="hover:text-white transition-colors">About</a>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: <Twitter size={16} />, label: 'Twitter' },
                { icon: <Github size={16} />, label: 'GitHub' },
                { icon: <Linkedin size={16} />, label: 'LinkedIn' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-[#0D1117] border border-[#1E2A38] flex items-center justify-center text-[#4A6080] hover:text-white hover:border-[#2A3A50] transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1E2A38]/50 text-center">
          <p className="text-xs text-[#2A3A50]">
            © 2024 PromptLib — Made with ❤️ for Thai Creators
          </p>
        </div>
      </div>
    </footer>
  )
}
