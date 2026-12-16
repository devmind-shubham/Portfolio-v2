import { motion } from 'framer-motion'
import { Layers, Shield, Zap, TrendingUp } from 'lucide-react'
import { approach } from '../data/portfolio'

const iconMap: Record<string, React.FC<{ size?: number; className?: string }>> = {
  Layers,
  Shield,
  Zap,
  TrendingUp,
}

const gradients = [
  { icon: 'from-violet-500/20 to-purple-500/10', border: 'border-violet-500/20', text: 'text-violet-400' },
  { icon: 'from-cyan-500/20 to-blue-500/10', border: 'border-cyan-500/20', text: 'text-cyan-400' },
  { icon: 'from-emerald-500/20 to-teal-500/10', border: 'border-emerald-500/20', text: 'text-emerald-400' },
  { icon: 'from-orange-500/20 to-amber-500/10', border: 'border-orange-500/20', text: 'text-orange-400' },
]

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export default function Approach() {
  return (
    <section id="approach" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="mb-16 text-center"
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold text-violet-400 tracking-[0.18em] uppercase mb-3"
          >
            Principles
          </motion.span>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight mb-4"
          >
            How I Build
          </motion.h2>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-[#94A3B8] text-lg max-w-xl mx-auto"
          >
            The principles guiding every decision from architecture to deployment.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {approach.map((item, i) => {
            const Icon = iconMap[item.icon]
            const style = gradients[i]
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className={`p-6 rounded-2xl border ${style.border} bg-white/[0.03] hover:bg-white/[0.05] transition-all duration-300 hover:-translate-y-1 group`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-gradient-to-br ${style.icon} border ${style.border}`}
                >
                  {Icon && <Icon size={20} className={style.text} />}
                </div>
                <h3 className="text-white font-bold text-base mb-3">{item.title}</h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
