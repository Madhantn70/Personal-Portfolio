import './About.css'
import InfoCard from './InfoCard.jsx'

function About() {
  return (
    <section id="about" className="about">

      <h2>About Me</h2>

      <p className="about-description">
        I'm a final-year Electronics and Communication
        Engineering student at Government College of
        Engineering, Erode, with a passion for
        full-stack development.
      </p>

      <p className="about-description">
        My internship experience and projects like
        AquaFeed have helped me develop practical
        skills in building real-world software
        applications.
      </p>

      <div className="about-grid">

        <InfoCard
          title="Education"
          value="B.E. ECE"
          description="2023 - 2027"
        />

        <InfoCard
          title="Experience"
          value="Full Stack Intern"
          description="Two47 Letters Tech"
        />

        <InfoCard
          title="Specialization"
          value="Web Development"
          description="HTML, CSS, Javascript, Python and MySQL"
        />

        <InfoCard
          title="Availability"
          value="Open to opportunities"
          description="Software internships"
        />
        <InfoCard
          title="Achievements"
          value="Code Rush - 2nd Place(₹15000)"
          description="InnovateX 3.0, Presidency University,Bengaluru"
/>    
        <InfoCard
          title="Achievements"
          value="Award for Innovation(₹2000)"
          description="Sri Sairam Engineering College,Chennai"
/>
<InfoCard
  title="National-Level Achievement"
  value="Top 5 - Smart India Hackathon"
  description="Carmunicate - V2V Communication"
/>
<InfoCard
  title="Paper Presentation"
  value="1st Prize"
  description="Government College of Engineering, Erode"
/>

      </div>

    </section>
  )
}

export default About