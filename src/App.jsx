
import Navbar from './components/navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>

        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />

      </main>

      <Footer />
    </>
  )
}

export default App
