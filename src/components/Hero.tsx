import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Mail, ChevronDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { personalInfo, heroRoles } from '../data/portfolio'

function HeroVisual() {
  const lines = [
    { text: 'const developer = {', color: 'text-violet-400' },
    { text: "  name: 'Shubham',", color: 'text-cyan-400' },
    { text: "  role: 'Full Stack',", color: 'text-cyan-400' },
    { text: '  experience: "4.5+ yrs",', color: 'text-emerald-400' },
    { text: '  stack: [', color: 'text-[#94A3B8]' },
    { text: "    'Node.js', 'React',", color: 'text-yellow-400' },
    { text: "    'TypeScript', 'Azure'", color: 'text-yellow-400' },
    { text: '  ],', color: 'text-[#94A3B8]' },
    { text: '  available: true,', color: 'text-cyan-400' },
    { text: '}', color: 'text-violet-400' },
  ]

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Glow behind card */}
      <div
        className="absolute inset-0 rounded-2xl blur-3xl opacity-20"
        style={{ background: 'radial-gradient(ellipse, #7C3AED 0%, #06B6D4 100%)' }}
      />

      {/* Terminal card */}
      <div className="relative bg-[#101624]/90 backdrop-blur-sm border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
          <span className="ml-auto text-xs text-[#94A3B8] font-mono">developer.ts</span>
        </div>
        <div className="p-5 font-mono text-sm leading-[1.75]">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.08, duration: 0.4 }}
              className={line.color}
            >
              {line.text}
            </motion.div>
          ))}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="inline-block w-[2px] h-5 bg-violet-400 ml-0.5 align-middle"
          />
        </div>
      </div>

      {/* Floating badges */}
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 -right-4 bg-[#101624]/90 backdrop-blur border border-violet-500/25 rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg shadow-violet-500/10"
      >
        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        <span className="text-xs text-[#94A3B8] font-medium">Node.js</span>
      </motion.div>

      <motion.div
        animate={{ y: [5, -5, 5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute -bottom-3 -left-5 bg-[#101624]/90 backdrop-blur border border-cyan-500/25 rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg shadow-cyan-500/10"
      >
        <span className="w-2 h-2 bg-cyan-400 rounded-full" />
        <span className="text-xs text-[#94A3B8] font-medium">Azure Cloud</span>
      </motion.div>

      <motion.div
        animate={{ y: [-3, 7, -3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute top-[45%] -right-8 bg-[#101624]/90 backdrop-blur border border-indigo-500/25 rounded-xl px-3 py-2 flex items-center gap-2"
      >
        <span className="w-2 h-2 bg-indigo-400 rounded-full" />
        <span className="text-xs text-[#94A3B8] font-medium">React.js</span>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % heroRoles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Background layers */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'radial-gradient(circle, #7C3AED 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        {/* Orb 1 — violet top-left */}
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.12, 0.22, 0.12] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, #7C3AED 0%, transparent 65%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Orb 2 — cyan bottom-right */}
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.08, 0.16, 0.08] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
          className="absolute -bottom-40 -right-20 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, #06B6D4 0%, transparent 65%)',
            filter: 'blur(100px)',
          }}
        />
        {/* Orb 3 — indigo center */}
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
          className="absolute top-[40%] left-[35%] w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, #4F46E5 0%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-300 text-xs font-medium mb-6"
            >
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              Available for opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#F8FAFC] mb-5 leading-[1.05] tracking-tight"
            >
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
                Shubham.
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="h-10 flex items-center mb-5"
            >
              <span className="text-xl sm:text-2xl font-medium text-[#94A3B8] mr-2">I'm a </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="text-xl sm:text-2xl font-semibold text-white"
                >
                  {heroRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-[#94A3B8] text-base sm:text-lg leading-relaxed mb-8 max-w-lg"
            >
              Software developer with 4.5+ years building enterprise-grade applications
              and scalable backend systems. Currently at{' '}
              <span className="text-white font-medium">PwC India</span> working on
              Adobe's billing and payments infrastructure.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/25 hover:-translate-y-px text-sm"
              >
                Explore My Work
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/20 text-white font-medium rounded-xl transition-all duration-200 hover:-translate-y-px text-sm"
              >
                Let's Connect
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-3"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2.5 text-[#94A3B8] hover:text-white bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/20 rounded-lg transition-all duration-200"
              >
                <GithubIcon size={17} />
              </a>
              <a
                href={personalInfo.linkedin}
                aria-label="LinkedIn profile"
                className="p-2.5 text-[#94A3B8] hover:text-white bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/20 rounded-lg transition-all duration-200"
              >
                <LinkedinIcon size={17} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send email"
                className="p-2.5 text-[#94A3B8] hover:text-white bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/20 rounded-lg transition-all duration-200"
              >
                <Mail size={17} />
              </a>
              <div className="h-4 w-px bg-white/[0.15]" />
              <span className="text-[#94A3B8] text-sm">{personalInfo.location}</span>
            </motion.div>
          </div>

          {/* Right: Terminal visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex justify-center items-center px-6"
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#94A3B8]"
          aria-hidden="true"
        >
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={15} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
