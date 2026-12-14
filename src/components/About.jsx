
import {
  Target,
  Fingerprint,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'
import { motion } from 'framer-motion'

const values = [
  {
    icon: Target,
    title: 'Precision in Every Detail',
    description:
      'Every detail matters, from the initial concept to the finished product.',
  },
  {
    icon: Fingerprint,
    title: 'Uniquely Yours',
    description:
      'Personalized creations that reflect your identity, ideas and style.',
  },
  {
    icon: Sparkles,
    title: 'Creativity Without Limits',
    description:
      'Transforming everyday products into something meaningful and memorable.',
  },
]

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">

        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-eyebrow">
            <span className="status-dot" />
            BEHIND THE BRAND
          </div>

          <h2>
            MORE THAN
            <br />
            <span className="text-red">JUST PRINTING.</span>
          </h2>

          <p>
            At Laser Vortex, we believe that every idea
            deserves to stand out. We bring creativity
            and personalization together to create
            products that make an impression.
          </p>

          <p>
            Whether you're building a brand, celebrating
            a special moment or creating something for
            yourself, we're here to bring your vision
            to life.
          </p>

          <a href="#contact" className="btn-primary">
            Let's Create Something
            <ArrowUpRight size={20} />
          </a>
        </motion.div>

        <div className="about-values">
          {values.map((value, index) => {
            const Icon = value.icon

            return (
              <motion.article
                key={value.title}
                className="value-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
              >
                <div className="value-icon">
                  <Icon size={28} strokeWidth={1.5} />
                </div>

                <div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </motion.article>
            )
          })}
        </div>

      </div>
    </section>
  )
}
