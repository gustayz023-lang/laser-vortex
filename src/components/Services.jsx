
import {
  Zap,
  Shirt,
  Coffee,
  Printer,
  ArrowUpRight,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { services } from '../data/services'

const icons = {
  Zap,
  Shirt,
  Coffee,
  Printer,
}

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">

        <div className="section-heading">
          <div className="section-eyebrow">
            <span className="status-dot" />
            WHAT WE DO
          </div>

          <h2>
            MADE TO <span className="text-red">STAND OUT.</span>
          </h2>

          <p>
            Your ideas deserve more than ordinary.
            Discover what we can create together.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = icons[service.icon]

            return (
              <motion.article
                className="service-card"
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <div className="service-card-top">
                  <div className="service-icon">
                    <Icon size={30} strokeWidth={1.5} />
                  </div>

                  <span className="service-number">
                    {service.number}
                  </span>
                </div>

                <span className="service-category">
                  {service.category}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a
                  href="#contact"
                  className="service-link"
                  aria-label={`Request a quote for ${service.title}`}
                >
                  Request a Quote
                  <ArrowUpRight size={18} />
                </a>
              </motion.article>
            )
          })}
        </div>

      </div>
    </section>
  )
}
