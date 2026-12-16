import { useState, type FormEvent, type ChangeEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send, CheckCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { personalInfo } from '../data/portfolio'

type FormState = {
  name: string
  email: string
  subject: string
  message: string
}

type Errors = Partial<Record<keyof FormState, string>>

const socialLinks = [
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'devmind-shubham',
    href: personalInfo.github,
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'Add LinkedIn',
    href: personalInfo.linkedin,
  },
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: personalInfo.location,
    href: null,
  },
]

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  function validate(): boolean {
    const e: Errors = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="py-24 relative">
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
            Get in Touch
          </motion.span>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight mb-4"
          >
            Let's Build Something Great.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-[#94A3B8] text-lg max-w-lg"
          >
            Have an interesting project, collaboration opportunity, or role in mind?
            I'd love to connect.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {socialLinks.map((link) => (
              <div key={link.label} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-violet-500/10 border border-violet-500/20 shrink-0">
                  <link.icon size={16} className="text-violet-400" />
                </div>
                <div>
                  <div className="text-xs text-[#94A3B8] mb-0.5">{link.label}</div>
                  {link.href ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-white text-sm font-medium hover:text-violet-300 transition-colors"
                    >
                      {link.value}
                    </a>
                  ) : (
                    <span className="text-white text-sm font-medium">{link.value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Availability note */}
            <div className="mt-8 p-5 bg-violet-500/5 border border-violet-500/15 rounded-2xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white font-medium text-sm">Available for opportunities</span>
              </div>
              <p className="text-[#94A3B8] text-sm leading-relaxed">
                Open to interesting full-stack roles, collaborative projects, and consulting opportunities.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center gap-4 p-10 bg-white/[0.03] border border-white/[0.07] rounded-2xl text-center"
              >
                <CheckCircle size={48} className="text-emerald-400" />
                <h3 className="text-white font-bold text-xl">Email Client Opened!</h3>
                <p className="text-[#94A3B8] text-sm max-w-xs">
                  Your email client should have opened with the message pre-filled.
                  Send it whenever you're ready.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
                aria-label="Contact form"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#94A3B8] mb-1.5">
                      Name <span className="text-violet-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={`w-full px-4 py-3 bg-white/[0.04] border rounded-xl text-white placeholder-[#64748B] text-sm outline-none transition-all duration-200 focus:bg-white/[0.07] focus:border-violet-500/50 ${
                        errors.name ? 'border-red-500/50' : 'border-white/[0.1]'
                      }`}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#94A3B8] mb-1.5">
                      Email <span className="text-violet-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`w-full px-4 py-3 bg-white/[0.04] border rounded-xl text-white placeholder-[#64748B] text-sm outline-none transition-all duration-200 focus:bg-white/[0.07] focus:border-violet-500/50 ${
                        errors.email ? 'border-red-500/50' : 'border-white/[0.1]'
                      }`}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1 text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[#94A3B8] mb-1.5">
                    Subject <span className="text-violet-400">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    className={`w-full px-4 py-3 bg-white/[0.04] border rounded-xl text-white placeholder-[#64748B] text-sm outline-none transition-all duration-200 focus:bg-white/[0.07] focus:border-violet-500/50 ${
                      errors.subject ? 'border-red-500/50' : 'border-white/[0.1]'
                    }`}
                  />
                  {errors.subject && (
                    <p id="subject-error" className="mt-1 text-xs text-red-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#94A3B8] mb-1.5">
                    Message <span className="text-violet-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, role, or idea..."
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`w-full px-4 py-3 bg-white/[0.04] border rounded-xl text-white placeholder-[#64748B] text-sm outline-none transition-all duration-200 focus:bg-white/[0.07] focus:border-violet-500/50 resize-none ${
                      errors.message ? 'border-red-500/50' : 'border-white/[0.1]'
                    }`}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                <p className="text-xs text-[#94A3B8]">
                  Submitting will open your email client with the message pre-filled.
                </p>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/25 hover:-translate-y-px text-sm"
                >
                  <Send size={15} />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
