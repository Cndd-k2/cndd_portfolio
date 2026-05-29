import { motion } from 'framer-motion'

const popIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

function App() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-5 py-12 sm:px-8 md:px-10 md:py-16">
      <motion.section
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
        aria-label="Hero portfolio"
        className="relative w-full overflow-hidden border-4 border-[#111111] bg-[#fff9f0] p-6 shadow-[10px_10px_0_#111111] sm:p-8 md:p-12"
      >
        <div className="pointer-events-none absolute -left-10 -top-10 h-28 w-28 rounded-full border-4 border-[#111111] bg-[#ff5d5d] md:h-36 md:w-36" />
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 border-4 border-[#111111] bg-[#3a86ff] md:h-40 md:w-40" />

        <div className="relative z-10 grid items-start gap-10 lg:grid-cols-[1.35fr_0.9fr]">
          <div>
            <motion.p
              variants={popIn}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mb-5 inline-block border-2 border-[#111111] bg-[#ffd60a] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] sm:text-sm"
            >
              Cndd • Frontend Developer
            </motion.p>

            <motion.h1
              variants={popIn}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-3xl text-4xl font-black leading-[0.95] text-[#111111] sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Je cree des interfaces web nettes, rapides et memorables.
            </motion.h1>

            <motion.p
              variants={popIn}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#111111] sm:text-lg"
            >
              Portfolio minimaliste style Neo-Brutalisme Pop: contraste fort,
              blocs colores et experience utilisateur directe. Objectif: convertir
              les visites en prises de contact.
            </motion.p>

            <motion.div
              variants={popIn}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center border-2 border-[#111111] bg-[#ff5d5d] px-5 py-3 text-sm font-bold uppercase tracking-[0.06em] text-[#111111] transition-transform duration-150 hover:-translate-y-1"
              >
                Voir mes projets
              </a>
              <a
                href="#contact"
                className="inline-flex items-center border-2 border-[#111111] bg-[#3a86ff] px-5 py-3 text-sm font-bold uppercase tracking-[0.06em] text-[#111111] transition-transform duration-150 hover:-translate-y-1"
              >
                Me contacter
              </a>
            </motion.div>

            <motion.ul
              variants={popIn}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <li className="border-2 border-[#111111] bg-[#fff9f0] px-3 py-2 text-sm font-semibold">
                React + Vite
              </li>
              <li className="border-2 border-[#111111] bg-[#ffd60a] px-3 py-2 text-sm font-semibold">
                Tailwind CSS
              </li>
              <li className="border-2 border-[#111111] bg-[#fff9f0] px-3 py-2 text-sm font-semibold">
                Framer Motion
              </li>
            </motion.ul>
          </div>

          <motion.aside
            variants={popIn}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="grid gap-4"
            aria-label="Resume rapide"
          >
            <article className="border-3 border-[#111111] bg-[#ffd60a] p-4 shadow-[6px_6px_0_#111111]">
              <p className="text-xs font-bold uppercase tracking-[0.08em]">Role</p>
              <p className="mt-2 text-xl font-black">Frontend & UI/UX</p>
            </article>

            <article className="border-3 border-[#111111] bg-[#ff5d5d] p-4 shadow-[6px_6px_0_#111111]">
              <p className="text-xs font-bold uppercase tracking-[0.08em]">Focus</p>
              <p className="mt-2 text-xl font-black">Performance, clarte, impact</p>
            </article>

            <article className="border-3 border-[#111111] bg-[#3a86ff] p-4 shadow-[6px_6px_0_#111111]">
              <p className="text-xs font-bold uppercase tracking-[0.08em]">Disponibilite</p>
              <p className="mt-2 text-xl font-black">Freelance & CDI</p>
            </article>
          </motion.aside>
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut', delay: 0.2 }}
        className="sr-only"
        id="projects"
      />
      <div id="contact" className="sr-only" />
    </main>
  )
}

export default App
