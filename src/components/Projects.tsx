import { motion } from 'framer-motion'
import { ExternalLink, Clock } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { projects } from '../data/portfolio'

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative flex flex-col bg-[#101624]/60 border border-white/[0.07] rounded-2xl overflow-hidden hover:border-white/[0.14] transition-all duration-400 hover:-translate-y-1 hover:shadow-2xl"
      style={{ '--shadow-color': project.accentColor } as React.CSSProperties}
    >
      {/* Top gradient bar */}
      <div
        className={`h-[2px] w-full bg-gradient-to-r ${project.gradient.replace('/20', '').replace('/10', '/60')}`}
      />

      {/* Code preview header */}
      <div className={`px-6 py-5 bg-gradient-to-br ${project.gradient} border-b border-white/[0.05]`}>
        <div className="flex items-center gap-1.5 mb-4">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          <span className="ml-auto text-[11px] text-[#94A3B8] font-mono opacity-70">
            {project.tech[0].toLowerCase().replace(/\s/g, '-')}.config.ts
          </span>
        </div>
        <div className="font-mono text-xs text-[#94A3B8] leading-6 space-y-0.5">
          <div>
            <span className="text-violet-400">const</span>{' '}
            <span className="text-cyan-400">project</span>{' '}
            <span className="text-[#94A3B8]">= {'{'}</span>
          </div>
          <div className="pl-4">
            <span className="text-[#94A3B8]">title:</span>{' '}
            <span className="text-emerald-400">'{project.title.split(' ').slice(0, 3).join(' ')}'</span>
            <span className="text-[#94A3B8]">,</span>
          </div>
          <div className="pl-4">
            <span className="text-[#94A3B8]">status:</span>{' '}
            <span className="text-yellow-400">'{project.status}'</span>
          </div>
          <div><span className="text-[#94A3B8]">{'}'}</span></div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-white font-bold text-lg leading-snug">{project.title}</h3>
          <span className="shrink-0 inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
            <Clock size={10} />
            {project.status}
          </span>
        </div>

        <p className="text-[#94A3B8] text-sm leading-relaxed flex-1">{project.description}</p>

        {/* Highlights */}
        <ul className="space-y-1.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-xs text-[#94A3B8]">
              <span className="w-1 h-1 rounded-full bg-violet-400 shrink-0" />
              {h}
            </li>
          ))}
        </ul>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[11px] px-2 py-0.5 bg-white/[0.05] border border-white/[0.08] text-[#94A3B8] rounded-lg"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action links */}
        <div className="flex items-center gap-3 pt-2 mt-auto border-t border-white/[0.05]">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-white transition-colors"
            >
              <GithubIcon size={15} />
              View Source
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm text-[#94A3B8]/50 cursor-not-allowed select-none">
              <GithubIcon size={15} />
              Private
            </span>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-white transition-colors ml-auto"
            >
              Live Demo
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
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

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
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
            Projects
          </motion.span>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight mb-4"
          >
            Selected Work
          </motion.h2>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="h-px w-16 bg-gradient-to-r from-violet-500 to-cyan-500"
          />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
