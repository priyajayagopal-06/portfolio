import { motion } from 'framer-motion'

const About = () => {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-gradient-to-br from-white via-brown-50/50 via-amber-50/30 to-coffee-50/40 relative overflow-hidden"
    >
      {/* Bright Grid Background */}
      <div className="absolute inset-0 opacity-25">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(139, 111, 90, 0.3) 2px, transparent 2px),
              linear-gradient(to bottom, rgba(139, 111, 90, 0.3) 2px, transparent 2px)
            `,
            backgroundSize: '50px 50px',
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-center text-charcoal-900 mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-base md:text-lg text-gray-600 font-body mb-6 leading-relaxed">
                I'm a BCA student who recently completed an internship at Dexian Technologies, where I gained hands-on experience in Full Stack Development using Java, Spring Boot, and PostgreSQL. I love learning new technologies, building efficient applications, and growing as a developer.
              </p>

              {/* Education */}
              <motion.div
                className="bg-gradient-to-r from-brown-100/70 via-amber-50/50 to-coffee-50/50 rounded-xl p-6 border-l-4 border-brown-600 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="text-xl font-heading font-semibold text-charcoal-900 mb-3">
                  Education
                </h3>
                <div className="space-y-2">
                  <p className="text-charcoal-800 font-body font-medium">
                    Bachelor of Computer Applications
                  </p>
                  <p className="text-charcoal-600 font-body">
                    Saveetha College of Liberal Arts and Sciences
                  </p>
                  <p className="text-brown-700 font-body font-medium">
                    2023 – 2026
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Famous Motivational Quote Block */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center justify-center h-full"
            >
              <div className="bg-gradient-to-br from-amber-50 to-brown-100 p-6 rounded-xl shadow-md text-center">
                <p className="text-xl font-serif font-bold italic text-amber-700 leading-relaxed">
                  “Live as if you were to die tomorrow. Learn as if you were to live forever.”
                </p>
                <p className="mt-4 text-base font-semibold text-brown-600">
                  — Mahatma Gandhi
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About