const areas = [
  { ico: '🧠', title: 'Explainable AI (XAI)', desc: 'Developing transparent and interpretable AI models for high-stakes domains like finance and healthcare. PhD thesis focused on ensemble XAI frameworks for credit risk prediction.' },
  { ico: '💳', title: 'Credit Risk & Financial AI', desc: 'Multi-stage stacked ensemble classifiers, hyperparameter optimization, and explainable frameworks for credit default risk forecasting in SMEs and corporate finance.' },
  { ico: '🏥', title: 'Healthcare AI', desc: 'Deep learning models for Alzheimer\'s classification, seizure detection using EEG-ECG fusion, liver transplantation clinical decision support, and cancer detection.' },
  { ico: '💬', title: 'Natural Language Processing', desc: 'Sentiment analysis, emotion detection, fake news detection, code generation from natural language, movie recommendation systems, and health data insights via NLP.' },
  { ico: '👁', title: 'Computer Vision & Deep Learning', desc: 'CNN-based finger vein identification, cyclone intensity estimation, brain tumor classification, automated image captioning, and supply chain traceability using ML.' },
  { ico: '🔮', title: 'Generative AI & LLMs', desc: 'Exploring Retrieval-Augmented Generation (RAG), multimodal cognitive processing (MedIntelliCare), and AI-driven smart systems for real-time applications.' },
]

export default function Research({ active }: { active: boolean }) {
  return (
    <section id="research" className={active ? 'active' : ''}>
      <div className="section-inner">
        <div className="rule" />
        <div className="section-eyebrow">Scholarly Work</div>
        <h2 className="section-title">Research Focus</h2>
        <p className="section-subtitle">Advancing AI with explainability, trustworthiness, and real-world applicability.</p>

        <div className="research-grid">
          {areas.map((a, i) => (
            <div key={i} className={`research-card fade-up${i > 0 ? ` d${Math.min(i, 4)}` : ''}`}>
              <div className="research-ico">{a.ico}</div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>

        <div className="research-highlight">
          <h3>🏆 PhD Research Highlight</h3>
          <p style={{ fontSize:'15px', color:'var(--slate2)', lineHeight:'1.85', marginTop:'10px' }}>
            Doctoral research titled{' '}
            <strong style={{ color:'var(--navy)' }}>&ldquo;Explainable Artificial Intelligence for Credit Risk Prediction&rdquo;</strong>{' '}
            at MIT World Peace University (2020–2024) focused on developing novel multi-stage stacked ensemble classifiers
            with heterogeneous base learners, adaptive 1D-CNNs for tabular data, and interpretive ensemble frameworks
            combining multiple XAI techniques to enhance trust in automated credit decisions.
            Achieved a perfect CGPA of 10/10 in coursework.
          </p>
        </div>
      </div>
    </section>
  )
}
