import { useState } from 'react'
import {
  ArrowUpRight,
  Camera,
  MessageSquare,
  Send,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import { services } from '../data/services'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service: '',
  quantity: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [preview, setPreview] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))

    setPreview(false)
  }

  function handleSubmit(event) {
    event.preventDefault()

    // Development mode only.
    // Connect a secure submission endpoint before launch.
    setPreview(true)
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">

        <div className="contact-content">

          <div className="section-eyebrow">
            <span className="status-dot" />
            LET'S GET STARTED
          </div>

          <h2>
            HAVE AN IDEA?
            <br />
            <span className="text-red">
              LET'S MAKE IT.
            </span>
          </h2>

          <p>
            Tell us what you have in mind. Whether it's
            a single personalized product or a larger
            project for your business, we'd love to
            hear from you.
          </p>

          <div className="contact-benefits">

            <div className="contact-benefit">
              <MessageSquare size={22} />
              <div>
                <h3>Personalized Attention</h3>
                <p>Let's discuss your unique project.</p>
              </div>
            </div>

            <div className="contact-benefit">
              <CheckCircle2 size={22} />
              <div>
                <h3>No-Obligation Quote</h3>
                <p>Explore your options before deciding.</p>
              </div>
            </div>

            <div className="contact-benefit">
              <Clock size={22} />
              <div>
                <h3>Project Planning</h3>
                <p>Find the right solution for your needs.</p>
              </div>
            </div>

          </div>

          <a
            href="https://www.instagram.com/laservortex/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social"
          >
            <Camera size={22} />
            <span>Connect with us on Instagram</span>
            <ArrowUpRight size={18} />
          </a>

        </div>

        <form
          className="quote-form"
          onSubmit={handleSubmit}
        >
          <div className="form-heading">
            <h3>Request a Quote</h3>
            <p>Let's bring your next project to life.</p>
          </div>

          <div className="form-row">

            <div className="form-field">
              <label htmlFor="name">Full Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-field">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Your phone number"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">

            <div className="form-field">
              <label htmlFor="service">Service *</label>
              <select
                id="service"
                name="service"
                value={form.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>

                {services.map((service) => (
                  <option
                    key={service.id}
                    value={service.title}
                  >
                    {service.title}
                  </option>
                ))}

                <option value="Other">
                  Other / Multiple Services
                </option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="quantity">Quantity</label>
              <input
                id="quantity"
                name="quantity"
                type="number"
                min="1"
                placeholder="e.g. 10"
                value={form.quantity}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-field">
            <label htmlFor="message">
              Tell Us About Your Project *
            </label>

            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Describe your idea, preferred colors, dimensions, deadline or any other details..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary quote-submit"
          >
            Request My Quote
            <Send size={18} />
          </button>

          {preview && (
            <div className="form-preview" role="status">
              Form validation successful.
              This is a development preview.
              Your request has not been sent.
            </div>
          )}

          <p className="form-note">
            Your information will only be used to
            respond to your project inquiry.
          </p>

        </form>

      </div>
    </section>
  )
}
