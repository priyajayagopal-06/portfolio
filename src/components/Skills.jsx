import { motion } from 'framer-motion'
import {
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiSpring,
  SiReact,
  SiPostgresql,
  SiPostman,
} from 'react-icons/si'
import { FaDatabase, FaCoffee } from 'react-icons/fa'

const Skills = () => {

  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'Java (Java 8)', icon: FaCoffee, level: 85 },
        { name: 'JavaScript', icon: SiJavascript, level: 80 },
        { name: 'HTML', icon: SiHtml5, level: 90 },
        { name: 'CSS', icon: SiCss3, level: 85 },
      ],
    },
    {
      title: 'Frameworks & Tools',
      skills: [
        { name: 'Spring Boot', icon: SiSpring, level: 80 },
        { name: 'React.js', icon: SiReact, level: 75 },
      ],
    },
    {
      title: 'Databases',
      skills: [
        { name: 'PostgreSQL', icon: SiPostgresql, level: 80 },
        { name: 'SQL', icon: FaDatabase, level: 85 },
      ],
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Postman', icon: SiPostman, level: 85 },
        { name: 'Excel', icon: null, level: 80 },
      ],
    },
  ]

  return (
    <section
      id="skills"
      className="py-20 md:py-28 bg-gradient-to-br from-white via-brown-50/50 via-amber-50/30 to-coffee-50/40 relative overflow-hidden"
    >
      {/* Bright Grid Background */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(139, 111, 90, 0.3) 2px, transparent 2px),
            linear-gradient(to bottom, rgba(139, 111, 90, 0.3) 2px, transparent 2px)
          `,
          backgroundSize: '55px 55px'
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
          Technical Skills
        </motion.h2>
        <motion.p
          className="text-center text-gray-600 mb-12 md:mb-16 font-body"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Technologies I work with
        </motion.p>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => {
              const colorGradients = [
                'from-brown-100/70 via-amber-50/50 to-white',
                'from-coffee-100/70 via-brown-50/50 to-white',
                'from-amber-100/60 via-coffee-50/40 to-white',
                'from-brown-200/60 via-amber-100/40 to-white',
              ];
              const borderColors = [
                'border-l-brown-600',
                'border-l-coffee-600',
                'border-l-amber-500',
                'border-l-brown-700',
              ];
              return (
                <motion.div
                  key={category.title}
                  className={`bg-gradient-to-br ${colorGradients[categoryIndex % colorGradients.length]} rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-l-4 ${borderColors[categoryIndex % borderColors.length]}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                <h3 className="text-xl font-heading font-semibold text-charcoal-900 mb-6 flex items-center gap-2">
                  <span className={`w-2 h-8 bg-gradient-to-b ${categoryIndex % 2 === 0 ? 'from-brown-600 via-amber-500 to-coffee-600' : 'from-coffee-600 via-brown-600 to-amber-500'} rounded-full`}></span>
                  {category.title}
                </h3>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => {
                      const IconComponent = skill.icon
                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: '-100px' }}
                          transition={{ duration: 0.5, delay: categoryIndex * 0.1 + skillIndex * 0.1 }}
                        >
                          <div className="flex items-center gap-3 mb-2">
                          {IconComponent && (
                            <IconComponent className="text-2xl text-brown-700" />
                          )}
                            {!IconComponent && skill.name === 'Excel' && (
                              <span className="text-2xl">📊</span>
                            )}
                            <span className="font-body font-medium text-gray-700">
                              {skill.name}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                            <motion.div
                            className={`h-3 rounded-full bg-gradient-to-r ${
                              categoryIndex === 0 ? 'from-brown-600 via-amber-500 to-coffee-600' :
                              categoryIndex === 1 ? 'from-coffee-600 via-brown-600 to-amber-500' :
                              categoryIndex === 2 ? 'from-amber-500 via-coffee-500 to-brown-700' :
                              'from-brown-700 via-coffee-600 to-amber-600'
                            }`}
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true, margin: '-100px' }}
                              transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.1 + 0.3 }}
                            />
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills

