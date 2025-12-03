import { motion } from 'framer-motion'
import { FaTrophy, FaAward, FaCertificate } from 'react-icons/fa'

const Achievements = () => {

  const achievements = [
    {
      icon: FaTrophy,
      title: 'Best Student Award',
      organization: 'ESN Publications',
      description: 'Recognized for outstanding academic performance and dedication.',
      gradient: 'from-brown-600 via-amber-500 to-coffee-600',
      bgGradient: 'from-brown-50/70 via-amber-50/50 to-white',
      iconBg: 'bg-gradient-to-br from-brown-100 to-amber-100',
    },
    {
      icon: FaAward,
      title: 'Best Student Researcher Award',
      organization: 'Kochi International Conference',
      description: 'Presented paper "Millennials vs Gen Z: A Comparative Study on Green Purchasing Behavior"',
      gradient: 'from-coffee-600 via-brown-600 to-amber-500',
      bgGradient: 'from-coffee-50/70 via-brown-50/50 to-white',
      iconBg: 'bg-gradient-to-br from-coffee-100 to-brown-100',
    },
    {
      icon: FaCertificate,
      title: 'Tech Star Summit',
      organization: 'Research Presentation',
      description: 'Presented 4 research papers on E-commerce Consumer Behavior',
      gradient: 'from-amber-500 via-coffee-500 to-brown-700',
      bgGradient: 'from-amber-50/70 via-coffee-50/50 to-white',
      iconBg: 'bg-gradient-to-br from-amber-100 to-coffee-100',
    },
  ]

  return (
    <section
      id="achievements"
      className="py-20 md:py-28 bg-gradient-to-br from-white via-brown-50/50 via-amber-50/30 to-coffee-50/40 relative overflow-hidden"
    >
      {/* Bright Grid Background */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(139, 111, 90, 0.3) 2px, transparent 2px),
            linear-gradient(to bottom, rgba(139, 111, 90, 0.3) 2px, transparent 2px)
          `,
          backgroundSize: '50px 50px'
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
          Achievements
        </motion.h2>
        <motion.p
          className="text-center text-gray-600 mb-12 md:mb-16 font-body"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Celebrating milestones and recognition
        </motion.p>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon
              return (
                <motion.div
                  key={achievement.title}
                  className={`bg-gradient-to-br ${achievement.bgGradient} rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/70 backdrop-blur-sm`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.03 }}
                >
                  <div className="flex flex-col items-center text-center">
                    <motion.div
                      className={`${achievement.iconBg} p-4 rounded-full mb-4 shadow-md`}
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                    >
                      {index === 0 && <IconComponent className="text-brown-700" size={48} />}
                      {index === 1 && <IconComponent className="text-coffee-700" size={48} />}
                      {index === 2 && <IconComponent className="text-amber-600" size={48} />}
                    </motion.div>
                    <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">
                      {achievement.title}
                    </h3>
                    <p className="font-body font-medium mb-2 text-brown-700">
                      {achievement.organization}
                    </p>
                    <p className="text-gray-600 font-body text-sm leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Achievements

