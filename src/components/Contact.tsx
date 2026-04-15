import { motion } from 'framer-motion'

function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-6xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8"
      >
        <h2 className="text-2xl font-semibold text-white md:text-3xl">Contacto</h2>
        <p className="mt-4 text-slate-300">
          Estoy abierto a oportunidades de prácticas profesionales y posiciones junior en desarrollo de
          software.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="mailto:virula1500@gmail.com"
            className="inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            virula1500@gmail.com
          </a>
          <a
            href="tel:+50237658103"
            className="inline-flex rounded-xl border border-slate-700 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-blue-400 hover:text-blue-300"
          >
            +502 3765-8103
          </a>
        </div>
      </motion.div>
    </section>
  )
}

export default Contact
