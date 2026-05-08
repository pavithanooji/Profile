export default function About({ active }: { active: boolean }) {
  return (
    <section id="about" className={active ? 'active' : ''}>
      <div className="section-inner">
        <div className="rule" />
        <div className="section-eyebrow">Background</div>
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">A passionate researcher, educator, and academic leader bridging AI theory and real-world impact.</p>

        <div className="about-grid">
          <div className="card fade-up">
            <h3>🧬 Professional Summary</h3>
            <p>
              Qualified Computer Engineer with around <strong>18 years</strong> of professional experience in industry and academia.
              Completed <strong>PhD in Computer Engineering (Explainable Artificial Intelligence)</strong> and{' '}
              <strong>Post-Doctoral Research in Artificial Intelligence</strong> from the{' '}
              <strong>National Taipei University of Business, Taiwan (2025–2026)</strong>.
              Certified Data Scientist with hands-on experience in Machine Learning, leveraging technology to solve
              real-world business and healthcare problems.
            </p>
          </div>

          <div className="card fade-up d1">
            <h3>🔧 Core Expertise</h3>
            <div className="skills-wrap">
              {['Explainable AI (XAI)','Machine Learning','Deep Learning','Natural Language Processing',
                'Data Science','Credit Risk AI','Healthcare AI','Computer Vision','Ensemble Methods',
                'Hyperparameter Tuning','Python','Big Data','Generative AI','Federated Learning'].map((s) => (
                <span key={s} className="skill-tag">{s}</span>
              ))}
            </div>
          </div>

          <div className="card fade-up d2">
            <h3>📬 Contact Details</h3>
            <div className="contact-pairs">
              <div className="contact-pair">
                <span className="ico">✉</span>
                <div>
                  <div className="lbl">Official Email</div>
                  <a href="mailto:pavitha.nooji@vupune.ac.in">pavitha.nooji@vupune.ac.in</a>
                </div>
              </div>
              <div className="contact-pair">
                <span className="ico">✉</span>
                <div>
                  <div className="lbl">Personal Email</div>
                  <a href="mailto:pavithanrai@gmail.com">pavithanrai@gmail.com</a>
                </div>
              </div>
              <div className="contact-pair">
                <span className="ico">📍</span>
                <div>
                  <div className="lbl">Location</div>
                  <span>Pune, Maharashtra, India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card fade-up d3">
            <h3>🌐 Academic Profiles</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:'7px', marginTop:'8px' }}>
              <a href="https://orcid.org/0000-0002-0577-8722" target="_blank" rel="noreferrer" className="footer-profile-link" style={{ background:'var(--off-white)', borderColor:'var(--border2)', color:'var(--slate2)' }}>🆔 ORCiD: 0000-0002-0577-8722</a>
              <a href="https://scholar.google.co.in/citations?user=SVoSzSAAAAAJ" target="_blank" rel="noreferrer" className="footer-profile-link" style={{ background:'var(--off-white)', borderColor:'var(--border2)', color:'var(--slate2)' }}>📚 Google Scholar</a>
              <a href="https://www.scopus.com/authid/detail.uri?authorId=57555956800" target="_blank" rel="noreferrer" className="footer-profile-link" style={{ background:'var(--off-white)', borderColor:'var(--border2)', color:'var(--slate2)' }}>🔬 Scopus ID: 57555956800</a>
              <a href="https://www.researchgate.net/profile/Pavitha-Nooji" target="_blank" rel="noreferrer" className="footer-profile-link" style={{ background:'var(--off-white)', borderColor:'var(--border2)', color:'var(--slate2)' }}>🔗 ResearchGate</a>
              <a href="https://vidwan.inflibnet.ac.in/profile/357323" target="_blank" rel="noreferrer" className="footer-profile-link" style={{ background:'var(--off-white)', borderColor:'var(--border2)', color:'var(--slate2)' }}>🎓 Vidwan (INFLIBNET)</a>
            </div>
          </div>

          <div className="scholarship-card fade-up d4">
            <h3>🏆 International Scholarship</h3>
            <p style={{ fontSize:'15px', color:'var(--slate2)', lineHeight:'1.8', marginTop:'12px' }}>
              Recipient of <strong style={{ color:'var(--blue-800)' }}>Commonwealth of Learning (COL), Canada — Skill for Work Scholarship (2021–2022)</strong>.
              Completed the <strong>COL-Grow with Google Skills for Work Certification Programme</strong> including
              Data Analytics and Project Management through Google and Coursera.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
