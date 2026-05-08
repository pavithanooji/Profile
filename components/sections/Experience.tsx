const timeline = [
  {
    period: 'Dec 2022 – Present',
    role: 'Assistant Professor',
    org: 'Faculty of Science and Technology, Vishwakarma University, Pune, Maharashtra, India',
    badge: 'leadership',
    label: 'Academic Leadership',
    dotColor: undefined,
  },
  {
    period: 'Aug 2022 – Dec 2022',
    role: 'Trainer (Faculty) — Machine Learning & Data Science',
    org: 'Seven Mentor Training Institute, Pune, Maharashtra, India',
    badge: 'training',
    label: 'Training & Education',
    dotColor: 'var(--blue-400)',
  },
  {
    period: 'Jun 2021 – Jun 2022',
    role: 'Assistant Professor — AI & Data Science',
    org: 'Vishwakarma Institute of Technology, Pune, Maharashtra, India',
    badge: 'academia',
    label: 'Academia',
    dotColor: undefined,
  },
  {
    period: 'Jan 2020 – Oct 2020',
    role: 'Lead IT (Data Science)',
    org: 'Rssquarz Tech Solution Pvt. Ltd., Pune, Maharashtra, India',
    badge: 'industry',
    label: 'Industry',
    dotColor: 'var(--gold)',
  },
  {
    period: 'Aug 2015 – Dec 2019',
    role: 'IT Infra Engineer (Data Science Focus)',
    org: 'Atyati Technologies Pvt. Ltd., Bangalore, Karnataka, India',
    badge: 'industry',
    label: 'Industry',
    dotColor: 'var(--gold)',
  },
  {
    period: 'Jul 2011 – Aug 2015',
    role: 'Data Analyst Consultant',
    org: 'A1 Logics, Mangaluru, Karnataka, India',
    badge: 'industry',
    label: 'Industry',
    dotColor: 'var(--gold)',
  },
  {
    period: 'Nov 2009 – Apr 2011',
    role: 'Faculty — Department of Computer Engineering',
    org: 'Siddaganga Institute of Technology, Tumkur, Karnataka, India',
    badge: 'academia',
    label: 'Academia',
    dotColor: undefined,
  },
  {
    period: 'Aug 2007 – Oct 2009',
    role: 'Faculty — Department of Computer Engineering',
    org: 'Vivekananda College of Engineering & Technology, Puttur, Karnataka, India',
    badge: 'academia',
    label: 'Academia',
    dotColor: undefined,
  },
]

export default function Experience({ active }: { active: boolean }) {
  return (
    <section id="experience" className={active ? 'active' : ''}>
      <div className="section-inner">
        <div className="rule" />
        <div className="section-eyebrow">Career</div>
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-subtitle">18+ years spanning academia, industry, and cutting-edge AI research.</p>

        <div className="timeline">
          {timeline.map((item, i) => (
            <div key={i} className={`tl-item fade-up${i > 0 ? ` d${Math.min(i, 4)}` : ''}`}>
              <div className="tl-dot" style={item.dotColor ? { background: item.dotColor } : undefined} />
              <div className="tl-card">
                <div className="tl-period">{item.period}</div>
                <div className="tl-role">{item.role}</div>
                <div className="tl-org">{item.org}</div>
                <span className={`tl-badge ${item.badge}`}>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
