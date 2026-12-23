import { useState } from 'react'
import './Contact.css'

function Contact() {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    setLoading(true)
    setStatus("")

    try {
      const response = await fetch(
        "https://formspree.io/f/xyejbdrb",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            message
          })
        }
      )

      if (response.ok) {
        setStatus("Message sent successfully!")

        setName("")
        setEmail("")
        setMessage("")
      } else {
        setStatus("Failed to send message. Please try again.")
      }

    } catch (error) {
      setStatus("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="contact">

      <h2>Get in Touch</h2>

      <p>
        I'm open to software development
        opportunities and collaborations.
      </p>

      <form onSubmit={handleSubmit}>

        <label htmlFor="name">Your Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          placeholder="Enter your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </button>

        {status && (
          <p className="form-status" role="status">{status}</p>
        )}

      </form>

    </section>
  )
}

export default Contact