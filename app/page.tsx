'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Loader from '@/components/Loader'
import CursorOverlay from '@/components/CursorOverlay'
import ScrollTop from '@/components/ScrollTop'
import Footer from '@/components/Footer'
import Home from '@/components/sections/Home'
import About from '@/components/sections/About'
import Experience from '@/components/sections/Experience'
import Education from '@/components/sections/Education'
import Research from '@/components/sections/Research'
import Publications from '@/components/sections/Publications'
import Patents from '@/components/sections/Patents'
import Conferences from '@/components/sections/Conferences'
import Certifications from '@/components/sections/Certifications'
import Admin from '@/components/sections/Admin'
import FDP from '@/components/sections/FDP'
import Contact from '@/components/sections/Contact'

export default function Page() {
  const [activeSection, setActiveSection] = useState('home')
  const [loading, setLoading] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const showSection = (id: string) => {
    setLoading(true)
    setMobileMenuOpen(false)
    setTimeout(() => {
      setActiveSection(id)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setTimeout(() => setLoading(false), 380)
    }, 520)
  }

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <CursorOverlay />
      <Loader visible={loading} />
      <Navbar
        activeSection={activeSection}
        showSection={showSection}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <main>
        {activeSection === 'home' && <Home active={true} showSection={showSection} />}
        {activeSection === 'about' && <About active={true} />}
        {activeSection === 'experience' && <Experience active={true} />}
        {activeSection === 'education' && <Education active={true} />}
        {activeSection === 'research' && <Research active={true} />}
        {activeSection === 'publications' && <Publications active={true} />}
        {activeSection === 'patents' && <Patents active={true} />}
        {activeSection === 'conferences' && <Conferences active={true} />}
        {activeSection === 'certifications' && <Certifications active={true} />}
        {activeSection === 'admin' && <Admin active={true} />}
        {activeSection === 'fdp' && <FDP active={true} />}
        {activeSection === 'contact' && <Contact active={true} />}
      </main>
      <Footer showSection={showSection} activeSection={activeSection} />
      <ScrollTop />
    </>
  )
}
