'use client'

import { useEffect } from 'react'

type HomeProps = {
  active: boolean
  showSection: (id: string) => void
}

export default function Home({ active, showSection }: HomeProps) {
  useEffect(() => {
    if (!active) return
    const timer = setTimeout(() => {
      const counters = document.querySelectorAll<HTMLElement>('#home .counter')
      counters.forEach((el) => {
        el.textContent = '0'
        const target = parseInt(el.dataset.target || '0')
        let cur = 0
        const step = Math.ceil(target / 28)
        const interval = setInterval(() => {
          cur = Math.min(cur + step, target)
          el.textContent = cur.toString()
          if (cur >= target) clearInterval(interval)
        }, 45)
      })
    }, 80)
    return () => clearTimeout(timer)
  }, [active])

  return (
    <section id="home" className={active ? 'active' : ''}>
      <div className="hero-wrap">
        <div className="fade-up">
          <div className="hero-eyebrow">
            <span className="dot" />
            Vishwakarma University, Pune, India
          </div>
          <h1 className="hero-name">
            Dr. Pavitha<br /><span>Nooji</span>
          </h1>
          <div className="hero-role">
            Associate Dean - Faculty of Science and Technology &amp; · Assistant Professor — Department of Artificial Intelligence
          </div>
          <p className="hero-bio">
            PhD in Explainable AI · Post-Doctoral Researcher (National Taipei University of Business, Taiwan) · Certified Data Scientist with 18+ years experience in academia and industry. Pioneering research in XAI, Machine Learning, Credit Risk, and Healthcare AI.
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="num counter" data-target="20">0</span>+
              <div className="lbl">Journal Publications</div>
            </div>
            <div className="hero-stat">
              <span className="num counter" data-target="5">0</span>+
              <div className="lbl">Patents</div>
            </div>
            <div className="hero-stat">
              <span className="num counter" data-target="34">0</span>+
              <div className="lbl">Conferences</div>
            </div>
            <div className="hero-stat">
              <span className="num counter" data-target="18">0</span>+
              <div className="lbl">Years Exp.</div>
            </div>
          </div>
          <div className="hero-btns">
            <button className="btn-outline" onClick={() => showSection('contact')}>✉ Contact Me</button>
          </div>
          <div className="hero-profiles">
            <a className="profile-pill" href="https://orcid.org/0000-0002-0577-8722" target="_blank" rel="noreferrer">🆔 ORCiD</a>
            <a className="profile-pill" href="https://scholar.google.co.in/citations?user=SVoSzSAAAAAJ" target="_blank" rel="noreferrer">📚 Google Scholar</a>
            <a className="profile-pill" href="https://www.scopus.com/authid/detail.uri?authorId=57555956800" target="_blank" rel="noreferrer">🔬 Scopus</a>
            <a className="profile-pill" href="https://www.researchgate.net/profile/Pavitha-Nooji" target="_blank" rel="noreferrer">🔗 ResearchGate</a>
            <a className="profile-pill" href="https://www.webofscience.com/wos/?mode=Nextgen&path=%2Fwos%2Fauthor%2Frid%2FABF-7429-2020" target="_blank" rel="noreferrer">🌐 Web of Science</a>
            <a className="profile-pill" href="https://vidwan.inflibnet.ac.in/profile/357323" target="_blank" rel="noreferrer">🎓 Vidwan</a>
            <a className="profile-pill" href="mailto:pavitha.nooji@vupune.ac.in">✉ Email</a>
          </div>
        </div>

        <div className="profile-card fade-up d2">
          <div className="profile-info">
            <h3>Dr. Pavitha Nooji</h3>
            <p className="sub">
              Associate Dean - Faculty of Science and Technology · Assistant Professor — Department of Artificial Intelligence
            </p>
            <div className="profile-tags">
              <span className="profile-tag">XAI</span>
              <span className="profile-tag">Deep Learning</span>
              <span className="profile-tag">Credit Risk AI</span>
              <span className="profile-tag">Healthcare AI</span>
              <span className="profile-tag">NLP</span>
            </div>
            <div className="profile-meta">
              <div className="profile-meta-row"><span className="ico">📍</span>Pune, Maharashtra, India</div>
              <div className="profile-meta-row"><span className="ico">🎓</span>PhD — Computer Engineering</div>
              <div className="profile-meta-row"><span className="ico">🌏</span>Post-Doc — National Taipei University, TAIWAN.</div>
              <div className="profile-meta-row"><span className="ico">✉</span>pavitha.nooji@vupune.ac.in</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
