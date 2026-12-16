import { motion } from 'framer-motion'
import { Server, Globe, Database, Sparkles } from 'lucide-react'
import { stats } from '../data/portfolio'

const cards = [
  {
    icon: Server,
    title: 'Backend Development',
    description:
      'Designing robust server-side systems with Node.js, Express.js, and event-driven architectures that handle enterprise-scale workloads.',
    color: 'text-violet-400',
    border: 'border-violet-500/20',
    bg: 'bg-violet-500/5',
  },
  {
    icon: Globe,
    title: 'API Architecture',
    description:
      'Building secure, well-structured RESTful APIs with JWT/OAuth 2.0 authentication and role-based access control.',
    color: 'text-cyan-400',
    border: 'border-cyan-500/20',
    bg: 'bg-cyan-500/5',
  },
  {
    icon: Database,
    title: 'Database Engineering',
    description:
      'Designing optimized schemas and stored procedures across SQL Server, MySQL, and MongoDB for performant data-driven applications.',
    color: 'text-emerald-400',
    border: 'border-emerald-500/20',
    bg: 'bg-emerald-500/5',
  },
  {
    icon: Sparkles,
    title: 'Continuous Learning',
    description:
      'Actively exploring Azure cloud services, SAP technologies, MCP integrations, and AI-powered development workflows.',
    color: 'text-orange-400',
    border: 'border-orange-500/20',
    bg: 'bg-orange-500/5',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

export default function About() {
  return (
    <section id="about" className="py-24 relative">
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
            About Me
          </motion.span>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight mb-4"
          >
            Beyond the Code
          </motion.h2>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="h-px w-16 bg-gradient-to-r from-violet-500 to-cyan-500"
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Bio text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <p className="text-[#94A3B8] text-lg leading-relaxed">
              I'm a{' '}
              <span className="text-white font-medium">Full Stack Developer</span> with
              4.5+ years of experience delivering enterprise-grade applications across
              healthcare and financial operations domains. Currently working as an
              Associate at{' '}
              <span className="text-white font-medium">PwC India</span>, where I'm
              building Adobe's billing and payments platform.
            </p>
            <p className="text-[#94A3B8] text-lg leading-relaxed">
              My core expertise lies in{' '}
              <span className="text-white font-medium">Node.js backend development</span>,
              building secure{' '}
              <span className="text-white font-medium">RESTful APIs</span>, and designing
              scalable systems on{' '}
              <span className="text-white font-medium">Microsoft Azure</span>. On the
              frontend, I work with React.js and Next.js to build responsive, maintainable
              applications.
            </p>
            <p className="text-[#94A3B8] text-lg leading-relaxed">
              I'm also actively exploring{' '}
              <span className="text-white font-medium">SAP CAP</span>,{' '}
              <span className="text-white font-medium">SAP BTP</span>, and AI-integrated
              development workflows — always looking for ways to build smarter and ship
              faster.
            </p>

            {/* Education & cert highlights */}
            <div className="pt-4 space-y-3">
              <div className="flex items-start gap-3 p-4 bg-white/[0.03] border border-white/[0.07] rounded-xl">
                <div className="w-2 h-2 bg-violet-400 rounded-full mt-2 shrink-0" />
                <div>
                  <span className="text-white font-medium text-sm">MCA</span>
                  <span className="text-[#94A3B8] text-sm"> — CGPA 8.5 &nbsp;·&nbsp; </span>
                  <span className="text-white font-medium text-sm">BCA</span>
                  <span className="text-[#94A3B8] text-sm"> — CGPA 8.4</span>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-white/[0.03] border border-white/[0.07] rounded-xl">
                <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 shrink-0" />
                <div>
                  <span className="text-white font-medium text-sm">Microsoft Azure AZ-900</span>
                  <span className="text-[#94A3B8] text-sm"> — Azure Fundamentals Certified</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Specialty cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {cards.map((card) => (
              <motion.div
                key={card.title}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className={`p-5 rounded-2xl border ${card.border} ${card.bg} hover:border-opacity-40 transition-all duration-300 group`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${card.bg} border ${card.border}`}>
                  <card.icon size={18} className={card.color} />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{card.title}</h3>
                <p className="text-[#94A3B8] text-xs leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-center p-6 bg-white/[0.03] border border-white/[0.07] rounded-2xl"
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className="text-[#94A3B8] text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
