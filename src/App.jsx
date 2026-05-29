import { useState } from 'react'
import { motion } from 'framer-motion'

const popIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const projects = [
  {
    title: 'Sekisa ye lelo',
    summary:
      'Une plateforme pour faire des dons à une œuvre de charité pour les enfants défavorisés.',
    stack: ['Design UI/UX', 'Base de données', 'Projet de groupe'],
    codeLabel: 'Design',
    color: 'bg-[#ffd60a]',
    liveUrl: 'https://sekisa-biso-lelo-web-site.vercel.app',
    codeUrl: 'https://www.figma.com/design/JzsO2TlOB4scTWwluJbEMi/sekisa-ye-lelo',
  },
  {
    title: 'Twitter Clone',
    summary:
      "Réplique fonctionnelle de l'application Twitter avec un flux social interactif.",
    stack: ['AdonisJS', 'PostgreSQL', 'Frontend Web'],
    color: 'bg-[#ff5d5d]',
    liveUrl: 'https://capstone-x-clone-adonis-cndd-k2-production-fb57.up.railway.app/',
    codeUrl: 'https://github.com/kadea-academy-learners/capstone-x-clone-adonis-Cndd-k2.git',
  },
  {
    title: 'Ancien portfolio (V1)',
    summary:
      "Première version de mon portfolio personnel, utilisée comme base d'évolution vers une direction visuelle plus affirmée.",
    stack: ['HTML/CSS', 'JavaScript', 'Portfolio'],
    color: 'bg-[#3a86ff]',
    liveUrl: 'https://cndd-k2.github.io/my-portfolio/',
    codeUrl: 'https://github.com/Cndd-k2/my-portfolio.git',
  },
]

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

function App() {
  const currentYear = new Date().getFullYear()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitState, setSubmitState] = useState({
    loading: false,
    type: '',
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!WEB3FORMS_KEY) {
      setSubmitState({
        loading: false,
        type: 'error',
        message:
          'Configuration manquante: ajoute VITE_WEB3FORMS_ACCESS_KEY dans ton environnement.',
      })
      return
    }

    setSubmitState({ loading: true, type: '', message: '' })

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: 'Nouveau message portfolio',
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
          botcheck: '',
        }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || "L'envoi du message a échoué.")
      }

      setSubmitState({
        loading: false,
        type: 'success',
        message: 'Message envoyé avec succès. Je te réponds vite.',
      })
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      setSubmitState({
        loading: false,
        type: 'error',
        message: error.message || "L'envoi du message a échoué.",
      })
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:gap-10 md:px-10 md:py-16">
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
              Mon nom est...
            </motion.p>

            <motion.h1
              variants={popIn}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-3xl text-4xl font-medium leading-[0.95] tracking-[-0.03em] text-[#111111] sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif" }}
            >
              Candide Malale
            </motion.h1>

            <motion.p
              variants={popIn}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#111111] sm:text-lg"
            >
              Développeur Frontend et UI/UX designer, je crée des expériences
              web modernes, claires et impactantes pour des marques et des
              produits ambitieux.
            </motion.p>

            <motion.div
              variants={popIn}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="/cv/CV_2026-05-29_Candide_Kihumba.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center border-2 border-[#111111] bg-[#ff5d5d] px-5 py-3 text-sm font-bold uppercase tracking-[0.06em] text-[#111111] transition-transform duration-150 hover:-translate-y-1"
              >
                Voir mon CV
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
            aria-label="Résumé rapide"
          >
            <article className="border-[3px] border-[#111111] bg-[#ffd60a] p-4 shadow-[6px_6px_0_#111111]">
              <p className="text-xs font-bold uppercase tracking-[0.08em]">Role</p>
              <p className="mt-2 text-xl font-black">Frontend & UI/UX</p>
            </article>

            <article className="border-[3px] border-[#111111] bg-[#ff5d5d] p-4 shadow-[6px_6px_0_#111111]">
              <p className="text-xs font-bold uppercase tracking-[0.08em]">Focus</p>
              <p className="mt-2 text-xl font-black">Performance, clarté, impact</p>
            </article>

            <article className="border-[3px] border-[#111111] bg-[#3a86ff] p-4 shadow-[6px_6px_0_#111111]">
              <p className="text-xs font-bold uppercase tracking-[0.08em]">Disponibilité</p>
              <p className="mt-2 text-xl font-black">Freelance & CDI</p>
            </article>
          </motion.aside>
        </div>
      </motion.section>

      <motion.section
        id="about"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.1, delayChildren: 0.05 }}
        aria-label="À propos"
        className="w-full border-4 border-[#111111] bg-[#fff9f0] p-6 shadow-[10px_10px_0_#111111] sm:p-8 md:p-10"
      >
        <motion.div
          variants={popIn}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="inline-block border-2 border-[#111111] bg-[#ffd60a] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] sm:text-sm">
              À propos
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              Je conçois des interfaces utiles, lisibles et distinctives.
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium sm:text-base">
            Une section unique pour comprendre qui je suis et les technologies que je maîtrise.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          <motion.div
            variants={popIn}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="border-[3px] border-[#111111] bg-[#fff9f0] p-5 shadow-[7px_7px_0_#111111]"
          >
            <p className="text-base leading-relaxed sm:text-lg">
              Je suis une créative passionnée par la communication, le digital
              et les projets à impact humain. À travers le développement web,
              le design sur Figma et la rédaction, j'aime concevoir des
              expériences à la fois esthétiques, claires et utiles.
            </p>
            <p className="mt-4 text-base leading-relaxed sm:text-lg">
              Curieuse et polyvalente, j'explore différentes façons de raconter
              des idées, transmettre des émotions et créer des connexions
              authentiques à travers le contenu et le visuel.
            </p>
          </motion.div>

          <motion.div
            variants={popIn}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="grid gap-4"
          >
            <article className="border-[3px] border-[#111111] bg-[#3a86ff] p-4 shadow-[6px_6px_0_#111111]">
              <p className="text-xs font-bold uppercase tracking-[0.08em]">Développement</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                <li className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold">HTML/CSS</li>
                <li className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold">JavaScript</li>
                <li className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold">React</li>
                <li className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold">TypeScript</li>
                <li className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold">Tailwind CSS</li>
                <li className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold">AdonisJS</li>
                <li className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold">PostgreSQL</li>
              </ul>
            </article>

            <article className="border-[3px] border-[#111111] bg-[#ff5d5d] p-4 shadow-[6px_6px_0_#111111]">
              <p className="text-xs font-bold uppercase tracking-[0.08em]">Outils</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                <li className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold">Git/GitHub</li>
                <li className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold">Figma</li>
                <li className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold">Canva</li>
              </ul>
            </article>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        id="projects"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.12, delayChildren: 0.05 }}
        aria-label="Projets sélectionnés"
        className="w-full border-4 border-[#111111] bg-[#fff9f0] p-6 shadow-[10px_10px_0_#111111] sm:p-8 md:p-10"
      >
        <motion.div
          variants={popIn}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="inline-block border-2 border-[#111111] bg-[#3a86ff] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] sm:text-sm">
              Section projets
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              Des interfaces qui convertissent et restent memorables.
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium sm:text-base">
            Sélection de projets représentatifs de mon approche: clarté, impact visuel et performance.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={popIn}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="group flex h-full flex-col border-[3px] border-[#111111] bg-[#fff9f0] shadow-[7px_7px_0_#111111]"
            >
              <div className={`border-b-[3px] border-[#111111] p-4 ${project.color}`}>
                <h3 className="text-2xl font-black leading-tight">{project.title}</h3>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <p className="text-sm leading-relaxed sm:text-base">{project.summary}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold uppercase tracking-[0.05em]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex gap-2">
                  <a
                    href={project.liveUrl}
                    className="border-2 border-[#111111] bg-[#ffd60a] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] transition-transform duration-150 group-hover:-translate-y-1"
                  >
                    Demo
                  </a>
                  <a
                    href={project.codeUrl}
                    className="border-2 border-[#111111] bg-[#fff9f0] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] transition-transform duration-150 group-hover:-translate-y-1"
                  >
                    {project.codeLabel || 'Code'}
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="contact"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.1, delayChildren: 0.05 }}
        aria-label="Formulaire de contact"
        className="w-full border-4 border-[#111111] bg-[#fff9f0] p-6 shadow-[10px_10px_0_#111111] sm:p-8 md:p-10"
      >
        <motion.div
          variants={popIn}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-8"
        >
          <p className="inline-block border-2 border-[#111111] bg-[#ff5d5d] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] sm:text-sm">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
            Un projet en tête? Parlons-en.
          </h2>
          <p className="mt-3 max-w-2xl text-sm font-medium sm:text-base">
            Décris ton besoin en quelques lignes pour que je te réponde rapidement.
          </p>
        </motion.div>

        <motion.form
          variants={popIn}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          onSubmit={handleSubmit}
          className="grid gap-4 md:grid-cols-2"
        >
            <label className="flex flex-col gap-2 text-sm font-bold uppercase tracking-[0.06em]">
              Nom
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
                className="border-[3px] border-[#111111] bg-[#fff9f0] px-3 py-3 text-base font-medium normal-case outline-none transition-transform duration-150 focus:-translate-y-1"
                placeholder="Ton nom"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-bold uppercase tracking-[0.06em]">
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="border-[3px] border-[#111111] bg-[#fff9f0] px-3 py-3 text-base font-medium normal-case outline-none transition-transform duration-150 focus:-translate-y-1"
                placeholder="ton@email.com"
              />
            </label>

            <label className="md:col-span-2 flex flex-col gap-2 text-sm font-bold uppercase tracking-[0.06em]">
              Message
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="resize-y border-[3px] border-[#111111] bg-[#fff9f0] px-3 py-3 text-base font-medium normal-case outline-none transition-transform duration-150 focus:-translate-y-1"
                placeholder="Dis-moi ton besoin, le contexte et le delai."
              />
            </label>

            <input type="hidden" name="botcheck" value="" />

            <div className="md:col-span-2 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={submitState.loading}
                className="border-[3px] border-[#111111] bg-[#ffd60a] px-5 py-3 text-sm font-black uppercase tracking-[0.06em] transition-transform duration-150 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitState.loading ? 'Envoi en cours...' : 'Envoyer le message'}
              </button>

              {submitState.message && (
                <p
                  className={`border-2 border-[#111111] px-3 py-2 text-sm font-semibold ${
                    submitState.type === 'success' ? 'bg-[#3a86ff]' : 'bg-[#ff5d5d]'
                  }`}
                >
                  {submitState.message}
                </p>
              )}
            </div>
        </motion.form>
      </motion.section>

      <motion.footer
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        aria-label="Pied de page"
        className="w-full border-4 border-[#111111] bg-[#fff9f0] p-6 shadow-[10px_10px_0_#111111] sm:p-8"
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-2xl font-black leading-tight">Candide Malale</p>
            <p className="mt-2 text-sm font-medium sm:text-base">Frontend Developer & UI/UX Designer</p>
          </div>

          <ul className="flex flex-wrap gap-2">
            <li>
              <a
                href="mailto:cnddkhb432@gmail.com"
                className="inline-flex border-2 border-[#111111] bg-[#ffd60a] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] transition-transform duration-150 hover:-translate-y-1"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href="tel:+243988052705"
                className="inline-flex border-2 border-[#111111] bg-[#ff5d5d] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] transition-transform duration-150 hover:-translate-y-1"
              >
                0988052705
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Cndd-k2"
                target="_blank"
                rel="noreferrer"
                className="inline-flex border-2 border-[#111111] bg-[#3a86ff] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] transition-transform duration-150 hover:-translate-y-1"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/candide-malale-5b7058259/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex border-2 border-[#111111] bg-[#fff9f0] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] transition-transform duration-150 hover:-translate-y-1"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="/cv/CV_2026-05-29_Candide_Kihumba.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex border-2 border-[#111111] bg-[#ffd60a] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] transition-transform duration-150 hover:-translate-y-1"
              >
                CV
              </a>
            </li>
          </ul>
        </div>

        <p className="mt-5 border-t-2 border-[#111111] pt-4 text-xs font-medium uppercase tracking-[0.06em]">
          © {currentYear} Candide Malale. Tous droits réservés.
        </p>
      </motion.footer>
    </main>
  )
}

export default App
