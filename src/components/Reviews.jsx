import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill={s <= rating ? '#F5B400' : '#D1D5DB'}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reseñas" className="py-24 bg-[#F0F4F2]">
      <div className="max-w-5xl mx-auto px-5">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-[#2E8B6E] text-xs font-semibold tracking-widest uppercase mb-4"
          >
            <div className="w-8 h-px bg-[#2E8B6E]" />
            Lo que dicen nuestras clientas
            <div className="w-8 h-px bg-[#2E8B6E]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-[Gilda_Display] text-4xl md:text-5xl text-[#1A3A2F] mb-3"
          >
            Reseñas Reales
          </motion.h2>
          {/* Overall rating */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-3 mt-4 bg-white rounded-2xl px-6 py-3 shadow-md"
          >
            <span className="font-[Gilda_Display] text-4xl text-[#1A3A2F]">4.9</span>
            <div>
              <StarRating rating={5} />
              <span className="text-[#5A6472] text-xs">en Google Reviews</span>
            </div>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#E5EDE9] relative"
            >
              {/* Quote mark */}
              <div className="absolute top-4 right-5 text-[#4CAF7D]/15 font-serif text-6xl leading-none select-none pointer-events-none">
                "
              </div>

              <StarRating rating={review.rating} />

              <p className="text-[#2C2C2C] text-sm leading-relaxed mt-4 mb-5 italic">
                "{review.text}"
              </p>

              <div className="flex items-center gap-3 border-t border-[#E5EDE9] pt-4">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2E8B6E] to-[#4A7FA5] flex items-center justify-center text-white text-sm font-semibold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[#1A3A2F] font-semibold text-sm">{review.name}</div>
                  <div className="text-[#5A6472] text-xs">{review.badge}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-[#5A6472] text-sm">
            Reseñas verificadas en{' '}
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2E8B6E] font-medium hover:underline"
            >
              Google Maps ↗
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
