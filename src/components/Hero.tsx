import { motion } from 'framer-motion'

function Hero() {
  return (
    <section id="inicio" className="mx-auto max-w-6xl px-6 pb-20 pt-20 md:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 shadow-soft md:p-12"
      >
        <p className="text-sm uppercase tracking-[0.2em] text-blue-400">Ingeniería en Sistemas</p>
        <h1 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
          Cristian Alejandro Virula Hidalgo
        </h1>
        <p className="mt-4 max-w-3xl text-slate-300 md:text-lg">
          Estudiante de 9no semestre en la Universidad Mariano Gálvez de Guatemala (Retalhuleu),
          enfocado en crear soluciones de software, automatización y productos tecnológicos con impacto
          real.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#proyectos"
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            Ver proyectos
          </a>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
