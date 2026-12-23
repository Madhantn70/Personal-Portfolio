import './Hero.css'

function Hero() {
  return (
    <section id="home" className="hero">

      <p className="hero-intro">
        Hi, I'm Madhan Thulasi Nagamanikkam
      </p>

      <h1>Full Stack Developer.</h1>

      <p className="hero-description">
        I build practical, user-friendly web
        applications using HTML, CSS, Javascript, Python and MySQL.
      </p>

      <p className="hero-education">
        Final-year B.E. ECE student · Class of 2027
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="primary-btn">
          View Projects
        </a>

        <a href="/resume.pdf" className="secondary-btn" download>
          Resume
        </a>
      </div>

    </section>
  )
}

export default Hero