const fdps = [
  { title:'FDP on NEP-2020: Orientation & Sensitization under Malaviya Mission – Teacher Training Programme (MM-TTP) of UGC | Grade: A+', yr:'2025', org:'UGC-MMTTC, JNV University, Jodhpur', type:'Two Weeks' },
  { title:'FDP on "Augmented & Virtual Reality and Block Chain Technologies"', yr:'Sep–Oct 2025', org:'', type:'One Week' },
  { title:'FDP on "Agentic AI for a Smarter, Adaptive, and Responsible Future"', yr:'Oct 2025', org:'Vishwakarma Institute of Technology, Pune', type:'One Week' },
  { title:'STTP on Data Analytics', yr:'Nov 2024', org:'Vishwakarma University, Pune', type:'One Week' },
  { title:'FDP on Leveraging Generative AI for Enhanced Teaching and Research', yr:'Oct 2024', org:'Vishwakarma University, Pune', type:'FDP' },
  { title:'FDP on Machine Learning Bootcamp', yr:'Jul 2024', org:'Vishwakarma Institute of Information Technology, Pune', type:'One Week' },
  { title:'FDP on Cloud Infrastructure (AWS)', yr:'Aug 2023', org:'Vishwakarma University, Pune', type:'One Week' },
  { title:'FDP on Recent Trends in Computing 3.0', yr:'Oct 2023', org:'Vishwakarma Institute of Technology, Pune', type:'One Week' },
  { title:'FDP on Innovative Teaching and Learning Pedagogy', yr:'Jul 2023', org:'', type:'One Week' },
  { title:'FDP on Machine Learning', yr:'Jul 2023', org:'Dr. D Y Patil Institute of Engineering & Management Research, Akurdi', type:'One Week' },
  { title:'International STTP on Mathematical Modelling and Computational Software', yr:'Mar–Apr 2023', org:'Hindustan Institute of Technology', type:'One Week' },
  { title:'ATAL FDP on "Quantum Computing for Real World Applications"', yr:'Jan 2022', org:'Vishwakarma Institute of Technology, Pune', type:'One Week' },
  { title:'FDP on "Recent Trends in Smart Computing"', yr:'Oct 2021', org:'VIIT Pune (CSI Pune Chapter)', type:'One Week' },
  { title:'FDP on "Emerging Paradigms in Artificial Intelligence and Data Science"', yr:'Aug 2021', org:'Vishwakarma Institute of Technology, Pune', type:'One Week' },
  { title:'National Level FDP: Recent Advances in Computer Science and Allied Domains (RACSAD-2021)', yr:'Jul 2021', org:'SVIT Nashik', type:'One Week' },
  { title:'FDP on "Artificial Intelligence and Machine Learning to Advance Academic Research" (with Vodafone)', yr:'Jun–Jul 2021', org:'', type:'FDP' },
  { title:'FDP on "Augment Reality & Virtual Reality" (IEEE, IE, ISTE)', yr:'Jun 2021', org:'', type:'FDP' },
  { title:'AICTE AQIS STTP: "Innovative & Inventive Problem Solving"', yr:'Jun–Jul 2021', org:'', type:'AICTE Sponsored' },
  { title:"International STTP: 'Advanced Applications in AI and Machine Learning'", yr:'Aug 2021', org:'', type:'International' },
  { title:'STTP on Outcomes-Based Teaching, Assessments and Evaluation', yr:'Aug 2021', org:'NBN Sinhagad School of Engg. & Inpods Inc., USA', type:'National Level' },
]

export default function FDP({ active }: { active: boolean }) {
  return (
    <section id="fdp" className={active ? 'active' : ''}>
      <div className="section-inner">
        <div className="rule" />
        <div className="section-eyebrow">Continuous Learning</div>
        <h2 className="section-title">FDP / STTP Attended</h2>
        <p className="section-subtitle">Continuous professional development through Faculty Development Programs and Short-Term Training Programs.</p>

        <div className="fdp-list">
          {fdps.map((f, i) => (
            <div key={i} className={`fdp-card fade-up${i % 3 > 0 ? ` d${i % 3}` : ''}`}>
              <div className="fdp-title">{f.title}</div>
              <div className="fdp-meta">
                <span className="fdp-yr">{f.yr}</span>
                {f.org && <span className="fdp-org">{f.org}</span>}
                <span className="fdp-type">{f.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
