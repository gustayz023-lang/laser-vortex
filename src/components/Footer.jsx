
import {
  ArrowUp,
  ArrowUpRight,
  Camera,
} from 'lucide-react'

import { services } from '../data/services'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#portfolio' },
  { label: 'About Us', href: '#about' },
  { label: 'Get a Quote', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-grid">

          <div className="footer-brand">

            <a href="#home" className="brand">
              LASER<span>VORTEX</span>
            </a>

            <p className="footer-tagline">
              YOUR VISION. OUR PRECISION.
            </p>

            <p className="footer-description">
              Bringing creativity and personalization
              together to turn your ideas into something
              extraordinary.
            </p>

            <a
              href="https://www.instagram.com/laservortex/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
              aria-label="Laser Vortex on Instagram"
            >
              <Camera size={20} />
            </a>

          </div>

          <div className="footer-column">
            <h3>Explore</h3>

            {navigation.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <div className="footer-column">
            <h3>Our Services</h3>

            {services.map((service) => (
              <a key={service.id} href="#services">
                {service.title}
              </a>
            ))}
          </div>

          <div className="footer-column footer-project">
            <h3>Let's Create</h3>

            <p>
              Have something in mind?
              Let's bring it to life.
            </p>

            <a href="#contact" className="btn-primary">
              Start a Project
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Laser Vortex.
            All rights reserved.
          </p>

          <button
            type="button"
            className="back-to-top"
            onClick={() => window.scrollTo({
              top: 0,
              behavior: 'smooth',
            })}
          >
            Back to top
            <ArrowUp size={16} />
          </button>

        </div>

      </div>
    </footer>
  )
}
