import { useState } from 'react'
import { profile } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { GitHubIcon, LinkedInIcon, MailIcon } from './icons'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio contact — ${form.name}`)
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <section id="contact">
      <div className="container">
        <SectionHeading
          index={5}
          title="Get in touch"
          sub="Backend roles, collaborations, or just want to talk Kafka — my inbox is open."
        />

        <div className="contact-grid">
          <Reveal>
            <div className="contact-info">
              <p>
                I'm currently exploring <strong>SDE-2 / senior backend roles</strong> with
                immediate availability. The fastest way to reach me is email or LinkedIn —
                I typically respond within a day.
              </p>
              <div className="contact-links">
                <a className="contact-link" href={`mailto:${profile.email}`}>
                  <span className="cl-icon"><MailIcon size={17} /></span>
                  <span>
                    <div className="cl-label">email</div>
                    <div className="cl-value">{profile.email}</div>
                  </span>
                </a>
                <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <span className="cl-icon"><LinkedInIcon size={17} /></span>
                  <span>
                    <div className="cl-label">linkedin</div>
                    <div className="cl-value">/in/aniketg06</div>
                  </span>
                </a>
                <a className="contact-link" href={profile.github} target="_blank" rel="noreferrer">
                  <span className="cl-icon"><GitHubIcon size={17} /></span>
                  <span>
                    <div className="cl-label">github</div>
                    <div className="cl-value">/iamaniketg</div>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cf-name">Name</label>
                  <input
                    id="cf-name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={set('name')}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cf-email">Email</label>
                  <input
                    id="cf-email"
                    type="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={set('email')}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="cf-msg">Message</label>
                <textarea
                  id="cf-msg"
                  rows={5}
                  placeholder="Role, project, or just a question…"
                  value={form.message}
                  onChange={set('message')}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">
                <MailIcon size={16} /> Send message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
