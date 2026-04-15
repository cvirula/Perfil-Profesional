function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-center text-sm text-slate-400 md:flex-row">
        <p>© {new Date().getFullYear()} Cristian Alejandro Virula Hidalgo.</p>
        <p>Portafolio profesional en React + Tailwind CSS</p>
      </div>
    </footer>
  )
}

export default Footer
