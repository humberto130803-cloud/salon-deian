import { motion } from 'framer-motion'

const highlights = [
  { label: 'Experiencia', desc: 'Años sirviendo a nuestras clientas con dedicación y profesionalismo.' },
  { label: 'Calidad', desc: 'Usamos productos y técnicas actualizadas para los mejores resultados.' },
  { label: 'Confianza', desc: 'Nuestras clientas regresan porque saben que están en buenas manos.' },
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#F8F9FA]">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&q=80"
                alt="Estilista trabajando en Salon DEIAN"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A3A2F]/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 max-w-[200px]">
              <div className="w-10 h-10 rounded-full bg-[#4CAF7D]/15 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4CAF7D" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#4CAF7D"/>
                </svg>
              </div>
              <div>
                <div className="font-[Gilda_Display] text-[#1A3A2F] text-lg font-bold leading-none">4.9</div>
                <div className="text-[#5A6472] text-xs">en Google Reviews</div>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-[#2E8B6E] text-xs font-semibold tracking-widest uppercase mb-4"
            >
              <div className="w-8 h-px bg-[#2E8B6E]" />
              Sobre Nosotros
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-[Gilda_Display] text-4xl md:text-5xl text-[#1A3A2F] leading-tight mb-5"
            >
              Tu salón de confianza en Panamá
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[#5A6472] text-base leading-relaxed mb-8"
            >
              En Salon de Beleza DEIAN nos hemos ganado la confianza de nuestras clientas gracias a un servicio cercano, honesto y de calidad. Somos un equipo de profesionales apasionadas por la belleza y el bienestar de cada persona que nos visita.
            </motion.p>

            <div className="space-y-5 mb-8">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#2E8B6E]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2E8B6E" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-[#1A3A2F] text-sm mb-0.5">{h.label}</div>
                    <div className="text-[#5A6472] text-sm">{h.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              href="#servicios"
              className="inline-flex items-center gap-2 bg-[#1A3A2F] hover:bg-[#2E8B6E] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors duration-200"
            >
              Ver nuestros servicios
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}
