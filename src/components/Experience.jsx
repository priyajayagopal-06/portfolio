import { motion } from 'framer-motion'
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa'

const Experience = () => {

  const experience = {
    title: 'Intern',
    company: 'Dexian Technologies',
    period: 'Sep 2025 – Nov 7, 2025',
    description: 'Completed internship at Dexian Technologies, where I worked in a microservices-based project environment. Gained experience in Full Stack Development using Java, Spring Boot, and PostgreSQL. Learned about software development processes, backend integration, and team collaboration in real-world projects.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Microservices'],
  }

  return (
    <section
      id="experience"
      className="py-20 md:py-28 bg-gradient-to-br from-white via-brown-50/50 via-amber-50/30 to-coffee-50/40 relative overflow-hidden"
    >
      {/* Bright Grid Background */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(139, 111, 90, 0.3) 2px, transparent 2px),
            linear-gradient(to bottom, rgba(139, 111, 90, 0.3) 2px, transparent 2px)
          `,
          backgroundSize: '48px 48px'
        }}></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-center text-charcoal-900 mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          Experience
        </motion.h2>

        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-gradient-to-br from-brown-50/70 via-amber-50/50 to-coffee-50/50 rounded-xl p-8 md:p-10 shadow-lg border-l-4 border-brown-600"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-brown-100 p-3 rounded-lg">
                <FaBriefcase className="text-brown-700 text-2xl" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-heading font-bold text-gray-800 mb-2">
                  {experience.title}
                </h3>
                <p className="text-xl font-body font-semibold text-brown-700 mb-3">
                  {experience.company}
                </p>
                <div className="flex items-center gap-2 text-charcoal-600 font-body mb-4">
                  <FaCalendarAlt className="text-brown-600" />
                  <span>{experience.period}</span>
                </div>
              </div>
            </div>

            <p className="text-gray-700 font-body leading-relaxed mb-6 text-base md:text-lg">
              {experience.description}
            </p>

            <div>
              <h4 className="font-heading font-semibold text-gray-800 mb-3">
                Technologies Used:
              </h4>
              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((tech) => (
                  <motion.span
                    key={tech}
                    className="px-4 py-2 bg-gradient-to-r from-brown-600 to-coffee-600 text-white rounded-full text-sm font-body font-medium hover:from-brown-700 hover:to-coffee-700"
                    whileHover={{ scale: 1.05 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Experience

