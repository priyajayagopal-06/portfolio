import { motion } from 'framer-motion'
import { FaCertificate } from 'react-icons/fa'

const Certifications = () => {

  const certification = {
    title: 'Master Program in Full Stack Java Development',
    organization: 'FITA Academy',
    duration: '3 months',
  }

  return (
    <section
      id="certifications"
      className="py-20 md:py-28 bg-gradient-to-br from-white via-brown-50/50 via-amber-50/30 to-coffee-50/40 relative overflow-hidden"
    >
      {/* Bright Grid Background */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(139, 111, 90, 0.3) 2px, transparent 2px),
            linear-gradient(to bottom, rgba(139, 111, 90, 0.3) 2px, transparent 2px)
          `,
          backgroundSize: '52px 52px'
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
          Certifications
        </motion.h2>

        <div className="max-w-3xl mx-auto">
          <motion.div
            className="bg-white rounded-xl p-8 md:p-10 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-start gap-6">
              <motion.div
                className="bg-gradient-to-br from-brown-100 to-amber-100 p-4 rounded-lg shadow-md"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <FaCertificate className="text-brown-700 text-4xl" />
              </motion.div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-heading font-semibold text-charcoal-900 mb-2">
                  {certification.title}
                </h3>
                <p className="text-lg font-body font-medium bg-gradient-to-r from-brown-600 to-coffee-600 bg-clip-text text-transparent mb-2">
                  {certification.organization}
                </p>
                <p className="text-gray-600 font-body">
                  Duration: {certification.duration}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Certifications

