const degrees = [
  {
    degree: 'Post-Doctoral Researcher',
    field: '🌏 Artificial Intelligence',
    inst: 'National Taipei University of Business, TAIWAN',
    period: '📅 2025 – 2026',
    grade: 'International Post-Doctoral Fellowship',
    gradeClass: 'gold',
    cardClass: 'gold',
  },
  {
    degree: 'PhD in Computer Engineering',
    field: '🧠 Explainable Artificial Intelligence (XAI)',
    inst: 'MIT World Peace University, Pune, Maharashtra, India',
    period: '📅 2020 – 2024',
    grade: 'Coursework CGPA: 10/10 ⭐',
    gradeClass: '',
    cardClass: '',
  },
  {
    degree: 'M.E. in Computer Engineering',
    field: '💻 Computer Engineering',
    inst: 'University of Pune, Maharashtra, India',
    period: '📅 2013 – 2015',
    grade: 'CGPA: 8.4 — First Class with Distinction',
    gradeClass: '',
    cardClass: '',
  },
  {
    degree: 'B.E. in Computer Science & Engineering',
    field: '🖥 Computer Science & Engineering',
    inst: 'Visvesvaraya Technological University, Karnataka, India',
    period: '📅 2002 – 2006',
    grade: '71.28% — First Class',
    gradeClass: '',
    cardClass: '',
  },
]

export default function Education({ active }: { active: boolean }) {
  return (
    <section id="education" className={active ? 'active' : ''}>
      <div className="section-inner">
        <div className="rule" />
        <div className="section-eyebrow">Qualifications</div>
        <h2 className="section-title">Academic Education</h2>
        <p className="section-subtitle">A strong foundation in Computer Engineering enriched by global research exposure.</p>

        <div className="edu-grid">
          {degrees.map((d, i) => (
            <div key={i} className={`edu-card${d.cardClass ? ' ' + d.cardClass : ''} fade-up${i > 0 ? ` d${i}` : ''}`}>
              <div className="edu-degree">{d.degree}</div>
              <div className="edu-field">{d.field}</div>
              <div className="edu-inst">{d.inst}</div>
              <div className="edu-period">{d.period}</div>
              <div className={`edu-grade${d.gradeClass ? ' ' + d.gradeClass : ''}`}>{d.grade}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
