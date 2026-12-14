
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="container hero-inner">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-eyebrow">
            <span className="status-dot" />
            CUSTOM PRINTING & PERSONALIZATION
          </div>

          <h1>
            YOUR VISION.
            <br />
            <span>OUR PRECISION.</span>
          </h1>

          <p>
            From custom neon signs to personalized apparel,
            mugs and premium business printing. We turn
            your ideas into something extraordinary.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn-primary">
              Start Your Project
              <ArrowUpRight size={20} />
            </a>

            <a href="#services" className="btn-secondary">
              Explore Services
              <ArrowDown size={18} />
            </a>
          </div>

          <div className="hero-details">
            <span>Custom Made</span>
            <span>Quality Focused</span>
            <span>Built Around You</span>
          </div>

        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="visual-ring ring-one" />
          <div className="visual-ring ring-two" />

          <div className="hero-brand">
            <span>LASER</span>
            <strong>VORTEX</strong>
          </div>

          <span className="visual-caption">
            IMAGINATION WITHOUT LIMITS
          </span>
        </motion.div>

      </div>
    </section>
  )
}
