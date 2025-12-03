import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-body text-gray-300">
            © 2025 Priya Jayagopal | Built with{' '}
            <span className="inline-block animate-pulse">💻</span> and creativity.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer


