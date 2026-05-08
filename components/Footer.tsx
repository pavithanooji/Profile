type FooterProps = {
  showSection: (id: string) => void
  activeSection: string
}

export default function Footer({ showSection }: FooterProps) {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">Dr. Pavitha Nooji</div>
            <p>
              Associate Dean - Faculty of Science and Technology &amp; Assistant Professor —
              Department of Artificial Intelligence, Faculty of Science &amp; Technology,
              Vishwakarma University, Pune. PhD in Explainable AI · Post-Doctoral Researcher
              (NTUB Taiwan) · Certified Data Scientist.
            </p>
            <div className="footer-social-links">
              <a className="fslink" href="https://orcid.org/0000-0002-0577-8722" target="_blank" rel="noreferrer">🆔 ORCiD</a>
              <a className="fslink" href="https://scholar.google.co.in/citations?user=SVoSzSAAAAAJ" target="_blank" rel="noreferrer">📚 Scholar</a>
              <a className="fslink" href="https://www.scopus.com/authid/detail.uri?authorId=57555956800" target="_blank" rel="noreferrer">🔬 Scopus</a>
              <a className="fslink" href="https://www.researchgate.net/profile/Pavitha-Nooji" target="_blank" rel="noreferrer">🔗 RG</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul className="footer-nav">
              {(['home','about','experience','education','research','publications','patents','conferences','certifications','admin','fdp','contact'] as const).map((id) => (
                <li key={id}>
                  <a onClick={() => showSection(id)}>
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Academic Profiles</h4>
            <div className="footer-profiles">
              <a className="footer-profile-link" href="https://orcid.org/0000-0002-0577-8722" target="_blank" rel="noreferrer">🆔 ORCiD: 0000-0002-0577-8722</a>
              <a className="footer-profile-link" href="https://scholar.google.co.in/citations?user=SVoSzSAAAAAJ" target="_blank" rel="noreferrer">📚 Google Scholar</a>
              <a className="footer-profile-link" href="https://www.scopus.com/authid/detail.uri?authorId=57555956800" target="_blank" rel="noreferrer">🔬 Scopus ID: 57555956800</a>
              <a className="footer-profile-link" href="https://www.researchgate.net/profile/Pavitha-Nooji" target="_blank" rel="noreferrer">🔗 ResearchGate</a>
              <a className="footer-profile-link" href="https://www.webofscience.com/wos/?mode=Nextgen&path=%2Fwos%2Fauthor%2Frid%2FABF-7429-2020" target="_blank" rel="noreferrer">🌐 Web of Science</a>
              <a className="footer-profile-link" href="https://vidwan.inflibnet.ac.in/profile/357323" target="_blank" rel="noreferrer">🎓 Vidwan (INFLIBNET)</a>
              <a className="footer-profile-link" href="mailto:pavitha.nooji@vupune.ac.in">✉ pavitha.nooji@vupune.ac.in</a>
            </div>
          </div>
        </div>

        <div className="footer-rule" />
        <div className="footer-bottom">
          <div className="footer-copy">© 2026 <span>Dr. Pavitha Nooji</span>. All rights reserved.</div>
          <div className="footer-bottom-links">
            <a onClick={() => showSection('about')}>About</a>
            <a onClick={() => showSection('publications')}>Publications</a>
            <a onClick={() => showSection('contact')}>Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
