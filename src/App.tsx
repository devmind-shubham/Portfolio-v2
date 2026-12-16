import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Approach from './components/Approach'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#080B12] text-[#F8FAFC]">
      <Navbar />
      <main>
        <Hero />
        {/* Separator */}
        <div className="section-glow" aria-hidden="true" />
        <About />
        <div className="section-glow" aria-hidden="true" />
        <Skills />
        <div className="section-glow" aria-hidden="true" />
        <Experience />
        <div className="section-glow" aria-hidden="true" />
        <Projects />
        <div className="section-glow" aria-hidden="true" />
        <Approach />
        <div className="section-glow" aria-hidden="true" />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
