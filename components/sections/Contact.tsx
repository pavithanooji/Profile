'use client'

import { useState, useRef, useEffect } from 'react'
import emailjs from '@emailjs/browser'

const EMAILJS_PUBLIC_KEY = 'cQdj_9wQt5bxSZRLd'
const EMAILJS_SERVICE_ID = 'service_kir7wo9'
const EMAILJS_TEMPLATE_ID = 'template_28i5dx5'

type Status = { type: 'idle' | 'loading' | 'success' | 'error'; msg: string }

export default function Contact({ active }: { active: boolean }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>({ type: 'idle', msg: '' })
  const [sending, setSending] = useState(false)
  const initialized = useRef(false)

  useEffect(() => {
    if (!initialized.current) {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY })
      initialized.current = true
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !message) {
      setStatus({ type: 'error', msg: '⚠️ Please fill in your name, email, and message.' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: 'error', msg: '⚠️ Please enter a valid email address.' })
      return
    }

    setSending(true)
    setStatus({ type: 'loading', msg: '⏳ Sending your message…' })

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: name,
        from_email: email,
        subject: subject || '(No subject)',
        message,
        to_email: 'pavitha.nooji@vupune.ac.in',
        reply_to: email,
      })
      setStatus({ type: 'success', msg: '✅ Message sent successfully! Dr. Nooji will get back to you soon.' })
      setName(''); setEmail(''); setSubject(''); setMessage('')
      setTimeout(() => setSending(false), 4000)
    } catch {
      setStatus({ type: 'error', msg: '❌ Failed to send. Please email directly: pavitha.nooji@vupune.ac.in' })
      setSending(false)
    }
  }

  return (
    <section id="contact" className={active ? 'active' : ''}>
      <div className="section-inner">
        <div className="rule" />
        <div className="section-eyebrow">Get in Touch</div>
        <h2 className="section-title">Contact</h2>
        <p className="section-subtitle">Open to collaborations, research partnerships, keynotes, and academic discussions.</p>

        <div className="contact-grid">
          <div className="form-card fade-up">
            <h3>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name">Your Name *</label>
                <input id="contact-name" className="form-input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Email Address *</label>
                <input id="contact-email" className="form-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" />
              </div>
              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" className="form-input" type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Research Collaboration / Query" />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message *</label>
                <textarea id="contact-message" className="form-textarea" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your message…" />
              </div>
              {status.type !== 'idle' && (
                <div className={`form-status ${status.type}`}>{status.msg}</div>
              )}
              <button type="submit" className="btn-primary" disabled={sending} style={{ marginTop:'8px' }}>
                {sending ? <><span className="spinner" /> Sending…</> : '✉ Send Message'}
              </button>
            </form>
          </div>

          <div className="info-card fade-up d2">
            <h3>Contact Information</h3>
            <div className="info-item">
              <div className="info-ico">✉</div>
              <div>
                <div className="info-lbl">Official Email</div>
                <div className="info-val"><a href="mailto:pavitha.nooji@vupune.ac.in">pavitha.nooji@vupune.ac.in</a></div>
              </div>
            </div>
            <div className="info-item">
              <div className="info-ico">✉</div>
              <div>
                <div className="info-lbl">Personal Email</div>
                <div className="info-val"><a href="mailto:pavithanrai@gmail.com">pavithanrai@gmail.com</a></div>
              </div>
            </div>
            <div className="info-item">
              <div className="info-ico">📍</div>
              <div>
                <div className="info-lbl">Institutional Address</div>
                <div className="info-val">Survey No. 2, 3, 4, Laxminagar, Kondhwa Budruk, Pune-411048, Maharashtra, India</div>
              </div>
            </div>
            <div className="info-item">
              <div className="info-ico">🏛</div>
              <div>
                <div className="info-lbl">Institution</div>
                <div className="info-val">Vishwakarma University, Pune</div>
              </div>
            </div>

            <div style={{ marginTop:'20px' }}>
              <div style={{ fontSize:'12px', textTransform:'uppercase', letterSpacing:'1px', color:'var(--slate3)', marginBottom:'12px', fontWeight:'500' }}>Academic Profiles</div>
              <div style={{ display:'flex', flexDirection:'column', gap:'7px' }}>
                <a href="https://orcid.org/0000-0002-0577-8722" target="_blank" rel="noreferrer" className="footer-profile-link" style={{ background:'var(--off-white)', borderColor:'var(--border2)', color:'var(--slate2)' }}>🆔 ORCiD: 0000-0002-0577-8722</a>
                <a href="https://scholar.google.co.in/citations?user=SVoSzSAAAAAJ" target="_blank" rel="noreferrer" className="footer-profile-link" style={{ background:'var(--off-white)', borderColor:'var(--border2)', color:'var(--slate2)' }}>📚 Google Scholar</a>
                <a href="https://www.scopus.com/authid/detail.uri?authorId=57555956800" target="_blank" rel="noreferrer" className="footer-profile-link" style={{ background:'var(--off-white)', borderColor:'var(--border2)', color:'var(--slate2)' }}>🔬 Scopus ID: 57555956800</a>
                <a href="https://www.researchgate.net/profile/Pavitha-Nooji" target="_blank" rel="noreferrer" className="footer-profile-link" style={{ background:'var(--off-white)', borderColor:'var(--border2)', color:'var(--slate2)' }}>🔗 ResearchGate</a>
                <a href="https://www.webofscience.com/wos/?mode=Nextgen&path=%2Fwos%2Fauthor%2Frid%2FABF-7429-2020" target="_blank" rel="noreferrer" className="footer-profile-link" style={{ background:'var(--off-white)', borderColor:'var(--border2)', color:'var(--slate2)' }}>🌐 Web of Science</a>
                <a href="https://vidwan.inflibnet.ac.in/profile/357323" target="_blank" rel="noreferrer" className="footer-profile-link" style={{ background:'var(--off-white)', borderColor:'var(--border2)', color:'var(--slate2)' }}>🎓 Vidwan</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
