import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skills } from '../data/portfolio'

type TabKey = keyof typeof skills

const tabs: { key: TabKey; label: string }[] = [
  { key: 'backend', label: 'Backend' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'database', label: 'Database' },
  { key: 'cloud', label: 'Cloud & Enterprise' },
  { key: 'tools', label: 'Tools' },
]

function SkillBadge({ name, level, delay }: { name: string; level: string; delay: number }) {
  const isLearning = level === 'learning'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:-translate-y-px cursor-default ${
        isLearning
          ? 'bg-transparent border border-dashed border-violet-500/40 text-violet-300 hover:border-violet-500/60'
          : level === 'primary'
          ? 'bg-white/[0.06] border border-white/[0.1] text-[#E2E8F0] hover:bg-white/[0.1] hover:border-white/20'
          : 'bg-white/[0.03] border border-white/[0.07] text-[#94A3B8] hover:bg-white/[0.06]'
      }`}
    >
      {isLearning && (
        <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse" />
      )}
      {name}
      {isLearning && (
        <span className="text-[10px] text-violet-400 font-medium tracking-wide">Learning</span>
      )}
    </motion.div>
  )
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<TabKey>('backend')

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="mb-14"
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold text-violet-400 tracking-[0.18em] uppercase mb-3"
          >
            Technical Skills
          </motion.span>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight mb-4"
          >
            Technologies I Work With
          </motion.h2>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="h-px w-16 bg-gradient-to-r from-violet-500 to-cyan-500"
          />
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Skill categories"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              role="tab"
              aria-selected={activeTab === tab.key}
              aria-controls={`panel-${tab.key}`}
              className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === tab.key
                  ? 'text-white'
                  : 'text-[#94A3B8] hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {activeTab === tab.key && (
                <motion.span
                  layoutId="activeTab"
                  className="absolute inset-0 bg-violet-600/20 border border-violet-500/30 rounded-lg"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Skills panel */}
        <div
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-label={`${activeTab} skills`}
          className="min-h-[160px]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex flex-wrap gap-3"
            >
              {skills[activeTab].map((skill, i) => (
                <SkillBadge
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={i * 0.05}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-6 text-xs text-[#94A3B8]"
        >
          <span className="flex items-center gap-2">
            <span className="inline-block w-8 h-px bg-white/30" />
            Established
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-8 h-px border-t border-dashed border-violet-500/60" />
            Currently Learning
          </span>
        </motion.div>
      </div>
    </section>
  )
}
