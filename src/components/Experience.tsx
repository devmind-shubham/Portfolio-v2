import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Briefcase, MapPin, Calendar } from 'lucide-react'
import { experience } from '../data/portfolio'

function ProjectCard({ project }: { project: (typeof experience)[0]['projects'][0] }) {
  return (
    <div className="mt-4 p-4 bg-white/[0.02] border border-white/[0.06] rounded-xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-white font-semibold text-sm">{project.name}</h4>
        <span className="text-[10px] text-[#94A3B8] bg-white/[0.05] border border-white/[0.08] px-2 py-0.5 rounded-full">
          {project.duration}
        </span>
      </div>
      <p className="text-[#94A3B8] text-xs leading-relaxed">{project.description}</p>
      {project.highlights.length > 0 && (
        <ul className="space-y-1.5">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-[#94A3B8]">
              <span className="w-1 h-1 bg-violet-400 rounded-full mt-1.5 shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-1.5 pt-1">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-[11px] px-2 py-0.5 bg-violet-500/10 border border-violet-500/20 text-violet-300 rounded-lg"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function ExperienceCard({ exp, index }: { exp: (typeof experience)[0]; index: number }) {
  const [expanded, setExpanded] = useState(index === 0)

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative pl-10"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-1 flex flex-col items-center">
        <div
          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
            exp.type === 'current'
              ? 'border-violet-500 bg-violet-500/20'
              : 'border-[#94A3B8]/40 bg-[#101624]'
          }`}
        >
          {exp.type === 'current' && (
            <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse" />
          )}
        </div>
      </div>

      {/* Card */}
      <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6 hover:border-white/[0.12] transition-all duration-300">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-white text-lg">{exp.company}</span>
              {exp.type === 'current' && (
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                  Current
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[#94A3B8] text-sm">
              <span className="flex items-center gap-1.5">
                <Briefcase size={12} />
                {exp.role}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={12} />
                {exp.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={12} />
                {exp.location}
              </span>
            </div>
          </div>
        </div>

        <p className="text-[#94A3B8] text-sm leading-relaxed mb-3">{exp.description}</p>

        {exp.projects.length > 0 && (
          <>
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors font-medium"
              aria-expanded={expanded}
            >
              {expanded ? 'Hide' : 'Show'} Projects ({exp.projects.length})
              <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown size={14} />
              </motion.span>
            </button>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  {exp.projects.map((p, i) => (
                    <ProjectCard key={i} project={p} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </motion.div>
  )
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="mb-16"
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold text-violet-400 tracking-[0.18em] uppercase mb-3"
          >
            Work History
          </motion.span>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight mb-4"
          >
            Professional Journey
          </motion.h2>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="h-px w-16 bg-gradient-to-r from-violet-500 to-cyan-500"
          />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-2 bottom-8 w-px bg-gradient-to-b from-violet-500/50 via-white/10 to-transparent" />

          <div className="space-y-10">
            {experience.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
