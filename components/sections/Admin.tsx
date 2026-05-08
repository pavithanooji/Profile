const roles = [
  { ico:'🏛', role:'Associate Dean', dept:'Faculty of Science and Technology' },
  { ico:'👩‍💼', role:'Head of the Department', dept:'Artificial Intelligence Department' },
  { ico:'📅', role:'Academic Coordinator', dept:'Artificial Intelligence Department' },
  { ico:'🗂', role:'Project Coordinator', dept:'Artificial Intelligence Department' },
  { ico:'💼', role:'Internship Coordinator', dept:'Artificial Intelligence Department' },
  { ico:'🏫', role:'Member of Academic Council', dept:'Vishwakarma University' },
  { ico:'📖', role:'Chairperson, Board of Studies', dept:'Artificial Intelligence Department' },
  { ico:'📝', role:'Member Secretary, Board of Studies', dept:'Artificial Intelligence Department' },
  { ico:'🏭', role:'Member Secretary, Industry Advisory Board', dept:'Artificial Intelligence Department' },
  { ico:'🧭', role:'Chairperson, Department Advisory Board', dept:'Artificial Intelligence Department' },
  { ico:'🔬', role:'Chairperson, Research Advisory Board', dept:'Artificial Intelligence Department' },
]

export default function Admin({ active }: { active: boolean }) {
  return (
    <section id="admin" className={active ? 'active' : ''}>
      <div className="section-inner">
        <div className="rule" />
        <div className="section-eyebrow">Leadership</div>
        <h2 className="section-title">Administrative Roles</h2>
        <p className="section-subtitle">Leadership responsibilities at Vishwakarma University, Pune.</p>

        <div className="admin-grid">
          {roles.map((r, i) => (
            <div key={i} className={`admin-card fade-up${i % 4 > 0 ? ` d${i % 4}` : ''}`}>
              <div className="admin-ico">{r.ico}</div>
              <div>
                <div className="admin-role">{r.role}</div>
                <div className="admin-dept">{r.dept}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
