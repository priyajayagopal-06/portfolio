import { motion } from 'framer-motion'

const Projects = () => {

  const projects = [
    {
      title: 'Task Manager App',
      description: 'Full-stack CRUD application integrating frontend, backend, and database with RESTful APIs. Built with React for the frontend, Spring Boot for the backend, and PostgreSQL for data persistence.',
      tech: ['React.js', 'Spring Boot', 'PostgreSQL', 'RESTful APIs'],
      gradient: 'from-brown-600 via-amber-500 to-coffee-600',
      bgGradient: 'from-brown-50/70 via-amber-50/50 to-coffee-50/50',
    },
    {
      title: 'Student Management System',
      description: 'Console-based application with add, update, delete, and view operations. Implemented using Java and Object-Oriented Programming principles.',
      tech: ['Java', 'OOP', 'Console Application'],
      gradient: 'from-coffee-600 via-brown-600 to-amber-500',
      bgGradient: 'from-coffee-50/70 via-brown-50/50 to-amber-50/50',
    },
    {
      title: 'To-do List App',
      description: 'Responsive web application using DOM manipulation and local storage. Features include adding, editing, deleting tasks with a clean and intuitive interface.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Local Storage'],
      gradient: 'from-amber-500 via-coffee-500 to-brown-700',
      bgGradient: 'from-amber-50/70 via-coffee-50/50 to-brown-50/50',
    },
    {
      title: 'IoT Automatic Fish Feeder',
      description: 'Arduino-based automatic fish feeder with servo motors and sensors. Automates feeding schedule and monitors feeding activity.',
      tech: ['Arduino', 'Servo Motors', 'Sensors', 'IoT'],
      gradient: 'from-brown-700 via-coffee-600 to-amber-600',
      bgGradient: 'from-brown-50/70 via-coffee-50/50 to-amber-50/50',
    },
  ]

  return (
    <section
      id="projects"
      className="py-20 md:py-28 bg-gradient-to-br from-white via-brown-50/50 via-amber-50/30 to-coffee-50/40 relative overflow-hidden"
    >
      {/* Bright Grid Background */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(139, 111, 90, 0.3) 2px, transparent 2px),
            linear-gradient(to bottom, rgba(139, 111, 90, 0.3) 2px, transparent 2px)
          `,
          backgroundSize: '45px 45px'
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
          Projects
        </motion.h2>
        <motion.p
          className="text-center text-gray-600 mb-12 md:mb-16 font-body"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Showcasing my work and creativity
        </motion.p>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className={`bg-gradient-to-br ${project.bgGradient} rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/50 backdrop-blur-sm`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className={`h-3 bg-gradient-to-r ${project.gradient}`}></div>
                <div className="p-6 bg-white/80 backdrop-blur-sm">
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-gray-800 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 font-body mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => {
                      const techColors = [
                        'bg-brown-100 text-brown-800 border-brown-500',
                        'bg-amber-100 text-amber-800 border-amber-500',
                        'bg-coffee-100 text-coffee-800 border-coffee-500',
                        'bg-brown-200 text-brown-900 border-brown-600',
                      ]
                      return (
                        <span
                          key={tech}
                          className={`px-3 py-1 ${techColors[techIndex % techColors.length]} border rounded-full text-sm font-body font-medium`}
                        >
                          {tech}
                        </span>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects