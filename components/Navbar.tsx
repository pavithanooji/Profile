'use client'

type NavbarProps = {
  activeSection: string
  showSection: (id: string) => void
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'patents', label: 'Patents' },
  { id: 'conferences', label: 'Conferences' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'admin', label: 'Admin' },
  { id: 'fdp', label: 'FDP' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ activeSection, showSection, mobileMenuOpen, setMobileMenuOpen }: NavbarProps) {
  return (
    <>
      <nav id="navbar">
        <div className="nav-brand" onClick={() => showSection('home')}>
          <div className="nav-crest">PN</div>
          <div className="nav-name">
            Dr. Pavitha Nooji
            <small>Associate Dean &amp; Assistant Professor — AI</small>
          </div>
        </div>

        <div className="nav-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link${activeSection === item.id ? ' active' : ''}`}
              onClick={() => showSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          className="hamburger"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`mobile-menu${mobileMenuOpen ? ' open' : ''}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-link${activeSection === item.id ? ' active' : ''}`}
            onClick={() => showSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </>
  )
}
