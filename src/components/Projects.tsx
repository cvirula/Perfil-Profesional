import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Invernadero Automatizado',
    description:
      'Sistema inteligente que automatiza el control de temperatura, humedad y riego mediante sensores y microcontroladores para optimizar cultivos.',
    technologies: ['Arduino', 'Sensores', 'Automatización'],
  },
  {
    title: 'Sistema de Educación de Lenguas',
    description:
      'Aplicación educativa para enseñanza de lenguas maternas de Guatemala e inglés, orientada a personas adultas con bajo nivel de alfabetización.',
    technologies: ['React Native / Flutter', 'APIs Backend', 'Base de datos'],
  },
  {
    title: 'Cubo LED 3D',
    description:
      'Desarrollo de cubo LED 3D de 10x10x10 controlado por Arduino, diseñado para mostrar figuras y animaciones tridimensionales con patrones programados.',
    technologies: ['Arduino', 'Electrónica', 'Programación embebida'],
  },
]

function Projects() {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-white md:text-3xl">Proyectos</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Projects
