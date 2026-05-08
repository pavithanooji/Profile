const certs = [
  { ico:'🏅', name:'Certified Data Scientist', issuer:'IABAC' },
  { ico:'📊', name:'Google Data Analytics', issuer:'Coursera & Google' },
  { ico:'📋', name:'Google Project Management', issuer:'Coursera & Google' },
  { ico:'🗄', name:'Big Data Specialization', issuer:'Coursera & UC San Diego' },
  { ico:'🤖', name:'Prompt Engineering Specialization', issuer:'Coursera & Vanderbilt University' },
  { ico:'🔵', name:'IBM Introduction to Machine Learning Specialization', issuer:'Coursera & IBM' },
  { ico:'✨', name:'Generative AI for Educators & Teachers', issuer:'Coursera' },
  { ico:'💼', name:'IBM AI Foundations for Business', issuer:'Coursera & IBM' },
  { ico:'🧮', name:'Introduction to Transfer Learning', issuer:'Great Learning Academy' },
  { ico:'🐍', name:'Python Programming — Basic to Advanced', issuer:'Udemy' },
  { ico:'📈', name:'Ultimate Python Bootcamp for Data Science & ML', issuer:'Udemy' },
  { ico:'🏫', name:'Artificial Intelligence (AI) in the Classroom', issuer:'Udemy' },
  { ico:'🧪', name:'Machine Learning & Deep Learning in Python & R', issuer:'Udemy' },
  { ico:'🌱', name:'Data Science Foundations', issuer:'Great Learning Academy' },
  { ico:'🤖', name:'Artificial Intelligence in Python', issuer:'Great Learning Academy' },
  { ico:'🚀', name:'Artificial Intelligence Projects', issuer:'Great Learning Academy' },
]

export default function Certifications({ active }: { active: boolean }) {
  return (
    <section id="certifications" className={active ? 'active' : ''}>
      <div className="section-inner">
        <div className="rule" />
        <div className="section-eyebrow">Professional Development</div>
        <h2 className="section-title">Certifications &amp; Courses</h2>
        <p className="section-subtitle">Professional certifications from leading global platforms in AI, Data Science, and Cloud.</p>

        <div className="cert-grid">
          {certs.map((c, i) => (
            <div key={i} className={`cert-card fade-up${i % 4 > 0 ? ` d${i % 4}` : ''}`}>
              <div className="cert-ico">{c.ico}</div>
              <div>
                <div className="cert-name">{c.name}</div>
                <div className="cert-issuer">{c.issuer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
