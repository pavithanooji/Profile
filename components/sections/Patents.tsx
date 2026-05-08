const patents = [
  { title: 'AI-Driven Smart Glasses for Real-Time Language Translation', num: '202521091299 A', date: 'Filed: 24/09/2025 · Published: 10/10/2025' },
  { title: 'Hybrid Deep Learning Framework for Seizure Detection Using EEG-ECG Fusion and Classifier Weight Optimization', num: '202521037943', date: 'Filed: 21/04/2025 · Published: 09/05/2025' },
  { title: 'A System for Novel Integration Strategy for Strategic Financial Risk Management', num: '202221038549', date: 'Filed: 05/07/2022 · Published: 22/07/2022' },
  { title: 'CNN Based Finger Vein Identification System', num: '202221008798', date: 'Filed: 19/02/2022 · Published: 11/03/2022' },
  { title: 'Methodology for Analyzing the Quality of Websites Based on Machine Learning Techniques', num: '202221000439', date: 'Filed: 04/01/2022 · Published: 14/01/2022' },
]

export default function Patents({ active }: { active: boolean }) {
  return (
    <section id="patents" className={active ? 'active' : ''}>
      <div className="section-inner">
        <div className="rule" />
        <div className="section-eyebrow">Intellectual Property</div>
        <h2 className="section-title">Indian Patents</h2>
        <p className="section-subtitle">5 filed and published Indian patents spanning AI, healthcare, and financial technology.</p>

        <div className="patent-grid">
          {patents.map((p, i) => (
            <div key={i} className={`patent-card fade-up${i > 0 ? ` d${Math.min(i, 4)}` : ''}`}>
              <div className="patent-tag">Patent Filed &amp; Published</div>
              <div className="patent-title">{p.title}</div>
              <div className="patent-num">{p.num}</div>
              <div className="patent-date">{p.date}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
