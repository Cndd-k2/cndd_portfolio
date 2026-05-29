import { motion } from 'framer-motion'

function App() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-16 md:px-10">
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full border-4 border-[#111111] bg-[#fff9f0] p-8 shadow-[8px_8px_0_#111111] md:p-14"
      >
        <p className="mb-4 inline-block border-2 border-[#111111] bg-[#ffd60a] px-3 py-1 text-sm font-bold uppercase tracking-[0.12em]">
          Portfolio v2 en construction
        </p>
        <h1 className="max-w-3xl text-4xl font-black leading-tight text-[#111111] md:text-6xl">
          Designer Frontend qui construit des interfaces minimales et percutantes.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#111111] md:text-lg">
          Stack active: React, Vite, Tailwind CSS et Framer Motion. Prochaine etape: section Hero finale et systeme de blocs neo-brutalistes.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="border-2 border-[#111111] bg-[#ff5d5d] px-4 py-2 text-sm font-semibold text-[#111111]">
            React + Vite
          </span>
          <span className="border-2 border-[#111111] bg-[#3a86ff] px-4 py-2 text-sm font-semibold text-[#111111]">
            Tailwind CSS
          </span>
          <span className="border-2 border-[#111111] bg-[#ffd60a] px-4 py-2 text-sm font-semibold text-[#111111]">
            Framer Motion
          </span>
        </div>
      </motion.section>
    </main>
  )
}

export default App
