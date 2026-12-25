
import { useState } from 'react'

import {
  motion,
  useReducedMotion
} from 'motion/react'

import {
  Mail,
  MapPin,
  Code2,
  ArrowUpRight,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  FileText,
  Download,
  MessageCircle,
  Phone,
  Copy,
  Check
} from 'lucide-react'

import './Contact.css'


const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: ''
}


function Contact() {

  const reduceMotion = useReducedMotion()

  const [form, setForm] = useState(initialForm)

  const [status, setStatus] = useState(null)

  const [loading, setLoading] = useState(false)
  const contactEmail = 'madhantn70@gmail.com'

// Replace with your actual mobile number
const contactPhone = '+91 8667602881'

const [copied, setCopied] = useState(false)
const [copyError, setCopyError] = useState(false)

async function handleCopyEmail() {
  try {
    await navigator.clipboard.writeText(contactEmail)

    setCopied(true)
    setCopyError(false)

    setTimeout(() => {
      setCopied(false)
    }, 2000)

  } catch (error) {
    setCopyError(true)
  }
}


  // Handle all form inputs

  function handleChange(event) {

    const { name, value } = event.target

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }))
  }


  // Handle form submission

  async function handleSubmit(event) {

    event.preventDefault()

    if (loading) return

    setStatus(null)


    // Validate input values

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {

      setStatus({
        type: 'error',
        message: 'Please complete all the fields.'
      })

      return
    }


    if (form.message.trim().length < 10) {

      setStatus({
        type: 'error',
        message:
          'Please enter a message with at least 10 characters.'
      })

      return
    }


    setLoading(true)

    try {

      const response = await fetch(

        'https://formspree.io/f/xyejbdrb',

        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },

          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim()
          })
        }
      )


      if (response.ok) {

        setStatus({
          type: 'success',

          message:
            'Thank you! Your message has been sent successfully.'
        })

        setForm(initialForm)

      } else {

        setStatus({
          type: 'error',

          message:
            'Unable to send your message. Please try again.'
        })
      }

    } catch (error) {

      setStatus({
        type: 'error',

        message:
          'Network error. Please check your connection and try again.'
      })

    } finally {

      setLoading(false)
    }
  }


  // Mouse-following spotlight

  function handlePointerMove(event) {

    if (
      reduceMotion ||
      event.pointerType !== 'mouse'
    ) {
      return
    }

    const card = event.currentTarget

    const rect = card.getBoundingClientRect()

    card.style.setProperty(
      '--contact-mouse-x',
      `${event.clientX - rect.left}px`
    )

    card.style.setProperty(
      '--contact-mouse-y',
      `${event.clientY - rect.top}px`
    )
  }


  return (

    <section
      id="contact"
      className="contact"
    >

      <div className="contact-container">


        {/* Section heading */}

        <motion.div

          className="contact-header"

          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }

          whileInView={{
            opacity: 1,
            y: 0
          }}

          viewport={{
            once: false,
            amount: 0.2
          }}

          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: 'easeOut'
          }}
        >

          <p className="contact-section-label">
            05 / GET IN TOUCH
          </p>

          <h2>
            Let's build something
            <br />
            <span>together.</span>
          </h2>

          <p className="contact-subtitle">
            Have an opportunity, a project idea or
            just want to connect? I'd love to hear
            from you.
          </p>

        </motion.div>


        <div className="contact-grid">


          {/* Left side - Contact information */}

          <div className="contact-info">


            {/* Availability card */}

            <motion.div

              className="contact-availability"

              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 30 }
              }

              whileInView={{
                opacity: 1,
                y: 0
              }}

              viewport={{
                once: false,
                amount: 0.2
              }}

              transition={{
                duration: reduceMotion ? 0 : 0.6
              }}
            >

              <div className="contact-availability-status">

                <span className="contact-status-dot" />

                Open to opportunities

              </div>

              <h3>Let's connect.</h3>

              <p>
                I'm looking for software development
                internships, entry-level opportunities
                and meaningful collaborations where
                I can learn, contribute and grow.
              </p>

            </motion.div>


            {/* Contact cards */}

            <div className="contact-socials">

{/* Email Card */}

<motion.div
  className="contact-social-card"

  initial={
    reduceMotion
      ? false
      : { opacity: 0, y: 25 }
  }

  whileInView={{
    opacity: 1,
    y: 0
  }}

  viewport={{
    once: false,
    amount: 0.2
  }}

  transition={{
    duration: reduceMotion ? 0 : 0.5
  }}
>

  <div className="contact-social-icon">
    <Mail size={23} />
  </div>

  <a
    href={`mailto:${contactEmail}`}
    className="contact-social-content contact-direct-link"
  >

    <h4>Email</h4>

    <p>{contactEmail}</p>

  </a>

  <button
    type="button"
    className={`contact-copy-btn ${copied ? 'copied' : ''}`}
    onClick={handleCopyEmail}
    aria-label={copied ? 'Email copied' : 'Copy email address'}
    title={copied ? 'Copied!' : 'Copy email'}
  >

    {copied ? (
      <Check size={19} />
    ) : (
      <Copy size={19} />
    )}

  </button>

  <span
    className="contact-copy-feedback"
    role="status"
  >
    {copied
      ? 'Copied!'
      : copyError
        ? 'Copy failed'
        : ''}
  </span>

</motion.div>


{/* Phone Card */}

<motion.a
  href={`tel:${contactPhone.replace(/\s/g, '')}`}

  className="contact-social-card"

  initial={
    reduceMotion
      ? false
      : { opacity: 0, y: 25 }
  }

  whileInView={{
    opacity: 1,
    y: 0
  }}

  viewport={{
    once: false,
    amount: 0.2
  }}

  transition={{
    duration: reduceMotion ? 0 : 0.5,
    delay: reduceMotion ? 0 : 0.08
  }}
>

  <div className="contact-social-icon">
    <Phone size={23} />
  </div>

  <div className="contact-social-content">

    <h4>Phone</h4>

    <p>{contactPhone}</p>

  </div>

  <ArrowUpRight
    size={19}
    className="contact-social-arrow"
  />

</motion.a>



              {/* Message */}

              <motion.a

                href="#contact-name"

                className="contact-social-card"

                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }

                whileInView={{
                  opacity: 1,
                  y: 0
                }}

                viewport={{
                  once: false,
                  amount: 0.2
                }}

                transition={{
                  duration: reduceMotion ? 0 : 0.5
                }}

                onClick={(event) => {
                  event.preventDefault()

                  document
                    .getElementById('contact-name')
                    ?.focus()
                }}
              >

                <div className="contact-social-icon">
                  <Mail size={23} />
                </div>

                <div className="contact-social-content">

                  <h4>Send a message</h4>

                  <p>Let's discuss an opportunity</p>

                </div>

                <ArrowUpRight
                  size={19}
                  className="contact-social-arrow"
                />

              </motion.a>


              {/* GitHub */}

              <motion.a

                href="https://github.com/Madhantn70"

                target="_blank"

                rel="noopener noreferrer"

                className="contact-social-card"

                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }

                whileInView={{
                  opacity: 1,
                  y: 0
                }}

                viewport={{
                  once: false,
                  amount: 0.2
                }}

                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : 0.08
                }}
              >

                <div className="contact-social-icon">
                  <Code2 size={23} />
                </div>

                <div className="contact-social-content">

                  <h4>GitHub</h4>

                  <p>Explore my repositories</p>

                </div>

                <ArrowUpRight
                  size={19}
                  className="contact-social-arrow"
                />

              </motion.a>


              {/* Location */}

              <motion.div

                className="contact-social-card"

                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }

                whileInView={{
                  opacity: 1,
                  y: 0
                }}

                viewport={{
                  once: false,
                  amount: 0.2
                }}

                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : 0.16
                }}
              >

                <div className="contact-social-icon">
                  <MapPin size={23} />
                </div>

                <div className="contact-social-content">

                  <h4>Location</h4>

                  <p>Tamil Nadu, India</p>

                </div>

              </motion.div>


              {/* Resume */}

              <motion.a

                href="/resume.pdf"

                download="Madhan_Resume.pdf"

                className="contact-social-card"

                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }

                whileInView={{
                  opacity: 1,
                  y: 0
                }}

                viewport={{
                  once: false,
                  amount: 0.2
                }}

                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : 0.24
                }}
              >

                <div className="contact-social-icon">
                  <FileText size={23} />
                </div>

                <div className="contact-social-content">

                  <h4>My Resume</h4>

                  <p>Download my latest resume</p>

                </div>

                <Download
                  size={19}
                  className="contact-social-arrow"
                />

              </motion.a>

            </div>

          </div>


          {/* Right side - Contact form */}

          <motion.div

            className="contact-form-card"

            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 40,
                    scale: 0.97
                  }
            }

            whileInView={{
              opacity: 1,
              y: 0,
              scale: 1
            }}

            viewport={{
              once: false,
              amount: 0.15
            }}

            transition={{
              duration: reduceMotion ? 0 : 0.65,
              ease: 'easeOut'
            }}

            onPointerMove={handlePointerMove}
          >

            <div
              className="contact-spotlight"
              aria-hidden="true"
            />


            {/* Form heading */}

            <div className="contact-form-heading">

              <div className="contact-form-icon">
                <MessageCircle size={25} />
              </div>

              <h3>Send a message</h3>

              <p>Great things begin with a conversation.</p>

            </div>


            <form
              onSubmit={handleSubmit}
              className="contact-form"
              aria-busy={loading}
            >


              {/* Name */}

              <div className="contact-field">

                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  maxLength={100}
                  disabled={loading}
                  required
                />

              </div>


              {/* Email */}

              <div className="contact-field">

                <label htmlFor="contact-email">
                  Email Address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  maxLength={254}
                  disabled={loading}
                  required
                />

              </div>


              {/* Subject */}

              <div className="contact-field">

                <label htmlFor="contact-subject">
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Internship opportunity"
                  value={form.subject}
                  onChange={handleChange}
                  maxLength={150}
                  disabled={loading}
                  required
                />

              </div>


              {/* Message */}

              <div className="contact-field">

                <label htmlFor="contact-message">
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your opportunity or project..."
                  value={form.message}
                  onChange={handleChange}
                  minLength={10}
                  maxLength={1000}
                  disabled={loading}
                  required
                />

                <span className="contact-character-count">

                  {form.message.length}/1000 characters

                </span>

              </div>


              {/* Submit button */}

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={loading}
              >

                {loading ? (

                  <>
                    <Loader2
                      size={20}
                      className="contact-spinner"
                    />

                    Sending message...
                  </>

                ) : (

                  <>
                    Send Message

                    <Send size={19} />
                  </>

                )}

              </button>


              {/* Success or error message */}

              {status && (

                <motion.div

                  className={`contact-form-status ${status.type}`}

                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 10 }
                  }

                  animate={{
                    opacity: 1,
                    y: 0
                  }}

                  role={
                    status.type === 'error'
                      ? 'alert'
                      : 'status'
                  }
                >

                  {status.type === 'success' ? (

                    <CheckCircle2 size={20} />

                  ) : (

                    <AlertCircle size={20} />

                  )}

                  <span>{status.message}</span>

                </motion.div>

              )}


              <p className="contact-form-note">

                Messages are delivered through Formspree.

              </p>

            </form>

          </motion.div>

        </div>

      </div>

    </section>
  )
}

export default Contact
