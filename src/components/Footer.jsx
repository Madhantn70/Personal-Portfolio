import './Footer.css'

function Footer() {

  const year = new Date().getFullYear()

  return (
    <footer className="footer">

      <h2>Madhan.</h2>

      <p>Full Stack Developer</p>

      <div className="footer-links">

        <a
          href="https://github.com/Madhantn70"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/madhan-thulasi-nagamanikkam-1a031527a/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>

        <a href="#home">
          Back to Top ↑
        </a>

      </div>

      <p className="copyright">
        © {year} Madhan Thulasi Nagamanikkam.
        All rights reserved.
      </p>

    </footer>
  )
}

export default Footer