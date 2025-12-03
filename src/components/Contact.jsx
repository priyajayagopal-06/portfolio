import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your message! I will get back to you soon.')
      setFormData({ name: '', email: '', message: '' })
      setIsSubmitting(false)
    }, 1000)
  }

  const contactInfo = [
    { 
      icon: FaEnvelope, 
      text: 'priyajayagopal435@gmail.com', 
      link: 'mailto:priyajayagopal435@gmail.com',
      iconBg: 'bg-brown-100',
      iconColor: 'text-brown-700'
    },
    { 
      icon: FaPhone, 
      text: '8610639261', 
      link: 'tel:+918610639261',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-700'
    },
    { 
      icon: FaMapMarkerAlt, 
      text: 'Porur, Chennai', 
      link: null,
      iconBg: 'bg-coffee-100',
      iconColor: 'text-coffee-800'
    },
  ]

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-gradient-to-br from-white via-brown-50/50 via-amber-50/30 to-coffee-50/40 relative overflow-hidden"
    >
      {/* Bright Grid Background */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(139, 111, 90, 0.3) 2px, transparent 2px),
            linear-gradient(to bottom, rgba(139, 111, 90, 0.3) 2px, transparent 2px)
          `,
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-center mb-4 text-charcoal-900"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          Get In Touch
        </motion.h2>
        <motion.p
          className="text-center text-gray-600 mb-12 md:mb-16 font-body"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Let's connect and create something amazing together!
        </motion.p>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                <h3 className="text-2xl font-heading font-semibold mb-6 text-charcoal-900">
                  Send a Message
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-body font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brown-500 focus:border-brown-500 font-body transition-all"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-body font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-charcoal-500 focus:border-charcoal-500 font-body transition-all"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-gray-700 font-body font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brown-600 focus:border-brown-600 font-body resize-none transition-all"
                      placeholder="Your message here..."
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-8 py-4 bg-gradient-to-r from-brown-600 via-amber-500 to-coffee-600 text-white rounded-xl font-body font-semibold shadow-lg hover:from-brown-700 hover:via-amber-600 hover:to-coffee-700 hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message ✨'}
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="bg-gradient-to-br from-white via-brown-50/70 to-amber-50/50 rounded-2xl p-8 shadow-xl border-2 border-brown-200 h-full">
                <h3 className="text-2xl font-heading font-semibold mb-8 text-charcoal-900">
                  Contact Information
                </h3>
                <div className="space-y-5 mb-8">
                  {contactInfo.map((info, index) => {
                    const IconComponent = info.icon
                    const content = (
                      <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/50 transition-all duration-300 group">
                        <div className={`${info.iconBg} p-4 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300`}>
                          <IconComponent className={`${info.iconColor} text-2xl`} />
                        </div>
                        <span className="font-body text-gray-700 font-medium flex-1">{info.text}</span>
                      </div>
                    )
                    
                    if (info.link) {
                      return (
                        <motion.a
                          key={index}
                          href={info.link}
                          className="block"
                          whileHover={{ x: 5 }}
                        >
                          {content}
                        </motion.a>
                      )
                    }
                    
                    return (
                      <div key={index}>
                        {content}
                      </div>
                    )
                  })}
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <h4 className="font-heading font-semibold text-gray-800 mb-4">
                    Connect with me
                  </h4>
                  <div className="flex gap-4">
                    <motion.a
                      href="https://www.linkedin.com/in/priya-jayagopal"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, y: -5, rotate: -5 }}
                      className="p-3 bg-gradient-to-br from-brown-600 to-coffee-600 text-white rounded-xl hover:from-brown-700 hover:to-coffee-700 hover:shadow-2xl transition-all duration-300 shadow-lg"
                    >
                      <FaLinkedin size={24} />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

