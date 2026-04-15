import { motion } from 'framer-motion'

const techGroups = [
  { title: 'Frontend', items: ['React Native', 'Flutter'] },
  { title: 'Backend', items: ['Node.js', 'Python'] },
  { title: 'Bases de datos', items: ['PostgreSQL', 'MySQL'] },
  { title: 'Otros', items: ['Docker', 'Arduino', 'APIs REST'] },
]

function TechStack() {
  return (
    <section id="tecnologias" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-white md:text-3xl">Tecnologías</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {techGroups.map((group, index) => (
          <motion.article
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <h3 className="text-lg font-semibold text-blue-400">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-sm text-slate-200"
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

export default TechStack
