import { motion } from 'framer-motion'

function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8"
      >
        <h2 className="text-2xl font-semibold text-white md:text-3xl">Sobre mí</h2>
        <p className="mt-5 leading-relaxed text-slate-300">
          Soy un estudiante avanzado de Ingeniería en Sistemas, actualmente en el penúltimo semestre de
          mi carrera. He desarrollado experiencia práctica en desarrollo de software, diseño de sistemas
          inteligentes, electrónica aplicada y creación de aplicaciones educativas. Me enfoco en construir
          soluciones funcionales, escalables y orientadas a resultados, combinando conocimiento técnico
          con una mentalidad de mejora continua y trabajo colaborativo.
        </p>
      </motion.div>
    </section>
  )
}

export default About
