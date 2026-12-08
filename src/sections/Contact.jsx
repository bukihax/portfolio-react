import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { ExtLink, GitHubIcon, LinkedInIcon } from '../components/Icons'
import { profile } from '../data'

// Length limits stop oversized or abusive submissions (the same limits are set on the inputs)
const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 }
const initialForm = { name: '', email: '', subject: '', message: '' }

function validate(f) {
  const errors = {}
  const name = f.name.trim()
  const email = f.email.trim()
  const subject = f.subject.trim()
  const message = f.message.trim()
  if (!name) errors.name = 'Name is required'
  else if (name.length > LIMITS.name) errors.name = `Keep it under ${LIMITS.name} characters`
  if (!email) errors.email = 'Email is required'
  else if (email.length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Enter a valid email address'
  if (!subject) errors.subject = 'Subject is required'
  else if (subject.length > LIMITS.subject) errors.subject = `Keep it under ${LIMITS.subject} characters`
  if (!message) errors.message = 'Message is required'
  else if (message.length < 20) errors.message = 'Message must be at least 20 characters'
  else if (message.length > LIMITS.message) errors.message = `Keep it under ${LIMITS.message} characters`
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [botField, setBotField] = useState('') // honeypot: real people never see or fill this
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    if (status === 'error') setStatus('idle')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setStatus('sending')
    try {
      // Netlify Forms: a same-origin POST, so no API keys or third-party scripts are needed
      const body = new URLSearchParams({
        'form-name': 'contact',
        'bot-field': botField,
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      })
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setStatus('success')
      setForm(initialForm)
    } catch {
      // Only report success when the server actually accepted the message
      setStatus('error')
    }
  }

  const inputClass = (field) =>
    `w-full bg-white/[0.03] border rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-1 transition-colors ${
      errors[field] ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-accent focus:ring-accent'
    }`

  const field = (name, label, props = {}) => (
    <div>
      <label htmlFor={`f-${name}`} className="sr-only">{label}</label>
      {props.rows ? (
        <textarea
          id={`f-${name}`}
          name={name}
          value={form[name]}
          onChange={handleChange}
          maxLength={LIMITS[name]}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `e-${name}` : undefined}
          className={`${inputClass(name)} resize-none`}
          {...props}
        />
      ) : (
        <input
          id={`f-${name}`}
          name={name}
          value={form[name]}
          onChange={handleChange}
          maxLength={LIMITS[name]}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `e-${name}` : undefined}
          className={inputClass(name)}
          {...props}
        />
      )}
      {errors[name] && <p id={`e-${name}`} className="text-xs text-red-400 mt-1">{errors[name]}</p>}
    </div>
  )

  return (
    <section id="contact" className="section">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20">
        <div>
          <SectionHeading
            index="06"
            label="Contact"
            title="Let’s work together."
            subtitle="I’m open to cybersecurity analyst, software engineering and IT support roles, remote or with relocation. Send a message and I’ll get back to you."
          />
          <Reveal delay={0.1} className="space-y-4">
            <ExtLink href={profile.linkedin} className="flex items-center gap-4 group w-fit">
              <span className="w-11 h-11 rounded-xl glass flex items-center justify-center text-gray-300 group-hover:text-accent transition-colors"><LinkedInIcon /></span>
              <span>
                <span className="block text-xs text-gray-500">LinkedIn</span>
                <span className="text-gray-300 group-hover:text-accent transition-colors">linkedin.com/in/ade-idowu</span>
              </span>
            </ExtLink>
            <ExtLink href={profile.github} className="flex items-center gap-4 group w-fit">
              <span className="w-11 h-11 rounded-xl glass flex items-center justify-center text-gray-300 group-hover:text-accent transition-colors"><GitHubIcon /></span>
              <span>
                <span className="block text-xs text-gray-500">GitHub</span>
                <span className="text-gray-300 group-hover:text-accent transition-colors">github.com/bukihax</span>
              </span>
            </ExtLink>
            <p className="text-sm text-gray-500 pt-2">{profile.location}</p>
          </Reveal>
        </div>

        <motion.form
          name="contact"
          method="POST"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          onSubmit={handleSubmit}
          noValidate
          className="glass rounded-3xl p-6 md:p-8 space-y-4 self-start"
        >
          {/* Honeypot field, hidden from people and screen readers; bots that fill it are dropped by Netlify */}
          <div className="hidden" aria-hidden="true">
            <label>
              Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" value={botField} onChange={(e) => setBotField(e.target.value)} />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {field('name', 'Your name', { type: 'text', placeholder: 'Your name', autoComplete: 'name' })}
            {field('email', 'Your email', { type: 'email', placeholder: 'you@company.com', autoComplete: 'email' })}
          </div>
          {field('subject', 'Subject', { type: 'text', placeholder: 'Subject' })}
          {field('message', 'Message', { rows: 6, placeholder: 'Tell me about the role or project…' })}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full py-3.5 bg-accent text-white font-semibold rounded-xl hover:bg-red-700 disabled:opacity-60 transition-colors"
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>

          <p role="status" aria-live="polite" className="text-sm text-center min-h-[1.25rem]">
            {status === 'success' && <span className="text-green-400">✓ Thanks! Your message was delivered. I’ll reply soon.</span>}
            {status === 'error' && <span className="text-red-400">Your message couldn’t be sent. Please try again, or reach me on LinkedIn.</span>}
          </p>
        </motion.form>
      </div>
    </section>
  )
}
