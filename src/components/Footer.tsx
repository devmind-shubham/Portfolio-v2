import { motion } from 'framer-motion'
import { Mail, ArrowUp } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { personalInfo } from '../data/portfolio'

const socials = [
  { icon: GithubIcon, href: personalInfo.github, label: 'GitHub' },
  { icon: LinkedinIcon, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
]

export default function Footer() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/[0.06] py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo + credit */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6"
          >
            <a
              href="#home"
              className="text-xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent"
            >
              SK.
            </a>
            <span className="hidden sm:block w-px h-4 bg-white/20" />
            <p className="text-[#94A3B8] text-sm text-center sm:text-left">
              Designed &amp; Built by{' '}
              <span className="text-white font-medium">{personalInfo.name}</span>
            </p>
            <span className="hidden sm:block w-px h-4 bg-white/20" />
            <p className="text-[#94A3B8] text-sm">
              © {new Date().getFullYear()} All rights reserved
            </p>
          </motion.div>

          {/* Social + back to top */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-3"
          >
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                className="p-2 text-[#94A3B8] hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/15 rounded-lg transition-all duration-200"
              >
                <s.icon size={15} />
              </a>
            ))}
            <div className="w-px h-4 bg-white/20" />
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2 text-[#94A3B8] hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/15 rounded-lg transition-all duration-200"
            >
              <ArrowUp size={15} />
            </button>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
