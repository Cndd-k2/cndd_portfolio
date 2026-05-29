import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const popIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const projectLinks = [
  {
    color: 'bg-[#ffd60a] dark:bg-[#e2b500]',
    liveUrl: 'https://sekisa-biso-lelo-web-site.vercel.app',
    codeUrl: 'https://www.figma.com/design/JzsO2TlOB4scTWwluJbEMi/sekisa-ye-lelo',
  },
  {
    color: 'bg-[#ff5d5d] dark:bg-[#d14f4f]',
    liveUrl: 'https://capstone-x-clone-adonis-cndd-k2-production-fb57.up.railway.app/',
    codeUrl: 'https://github.com/kadea-academy-learners/capstone-x-clone-adonis-Cndd-k2.git',
  },
  {
    color: 'bg-[#3a86ff] dark:bg-[#2f6ccf]',
    liveUrl: 'https://cndd-k2.github.io/my-portfolio/',
    codeUrl: 'https://github.com/Cndd-k2/my-portfolio.git',
  },
]

const translations = {
  fr: {
    langLabel: 'Langue',
    nav: {
      home: 'Accueil',
      about: 'À propos',
      projects: 'Projets',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Fermer',
    },
    theme: {
      light: 'Jour',
      dark: 'Nuit',
      toggleToDark: 'Passer en mode nuit',
      toggleToLight: 'Passer en mode jour',
    },
    hero: {
      intro: 'Mon nom est...',
      name: 'Candide Malale',
      subtitle:
        'Développeur Frontend et UI/UX designer, je crée des expériences web modernes, claires et impactantes pour des marques et des produits ambitieux.',
      cv: 'Voir mon CV',
      contact: 'Me contacter',
      chips: ['React + Vite', 'Tailwind CSS', 'Framer Motion'],
      quick: [
        { label: 'Rôle', value: 'Frontend & UI/UX' },
        { label: 'Focus', value: 'Performance, clarté, impact' },
        { label: 'Disponibilité', value: 'Freelance & CDI' },
      ],
    },
    about: {
      tag: 'À propos',
      title: 'Je conçois des interfaces utiles, lisibles et distinctives.',
      side:
        'Une section unique pour comprendre qui je suis et les technologies que je maîtrise.',
      p1: 'Je suis une créative passionnée par la communication, le digital et les projets à impact humain. À travers le développement web, le design sur Figma et la rédaction, j aime concevoir des expériences à la fois esthétiques, claires et utiles.',
      p2: 'Curieuse et polyvalente, j explore différentes façons de raconter des idées, transmettre des émotions et créer des connexions authentiques à travers le contenu et le visuel.',
      devTitle: 'Développement',
      dev: ['HTML/CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'AdonisJS', 'PostgreSQL'],
      toolsTitle: 'Outils',
      tools: ['Git/GitHub', 'Figma', 'Canva'],
    },
    projects: {
      tag: 'Section projets',
      title: 'Des interfaces qui convertissent et restent mémorables.',
      side: 'Sélection de projets représentatifs de mon approche: clarté, impact visuel et performance.',
      demo: 'Demo',
      code: 'Code',
      items: [
        {
          title: 'Sekisa ye lelo',
          summary: 'Une plateforme pour faire des dons à une œuvre de charité pour les enfants défavorisés.',
          stack: ['Design UI/UX', 'Base de données', 'Projet de groupe'],
          codeLabel: 'Design',
        },
        {
          title: 'Twitter Clone',
          summary: "Réplique fonctionnelle de l'application Twitter avec un flux social interactif.",
          stack: ['AdonisJS', 'PostgreSQL', 'Frontend Web'],
        },
        {
          title: 'Ancien portfolio (V1)',
          summary: 'Première version de mon portfolio personnel, utilisée comme base d évolution vers une direction visuelle plus affirmée.',
          stack: ['HTML/CSS', 'JavaScript', 'Portfolio'],
        },
      ],
    },
    contact: {
      tag: 'Contact',
      title: 'Un projet en tête? Parlons-en.',
      intro: 'Décris ton besoin en quelques lignes pour que je te réponde rapidement.',
      name: 'Nom',
      email: 'Email',
      message: 'Message',
      namePlaceholder: 'Ton nom',
      emailPlaceholder: 'ton@email.com',
      messagePlaceholder: 'Dis-moi ton besoin, le contexte et le delai.',
      submit: 'Envoyer le message',
      sending: 'Envoi en cours...',
      configMissing: 'Configuration manquante: ajoute VITE_WEB3FORMS_ACCESS_KEY dans ton environnement.',
      sendError: "L'envoi du message a échoué.",
      sendSuccess: 'Message envoyé avec succès. Je te réponds vite.',
    },
    footer: {
      role: 'Frontend Developer & UI/UX Designer',
      rights: 'Tous droits réservés.',
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      cv: 'CV',
    },
  },
  en: {
    langLabel: 'Language',
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
    },
    theme: {
      light: 'Light',
      dark: 'Dark',
      toggleToDark: 'Switch to dark mode',
      toggleToLight: 'Switch to light mode',
    },
    hero: {
      intro: 'My name is...',
      name: 'Candide Malale',
      subtitle:
        'Frontend Developer and UI/UX designer creating modern, clear, and impactful web experiences for ambitious brands and products.',
      cv: 'View my CV',
      contact: 'Contact me',
      chips: ['React + Vite', 'Tailwind CSS', 'Framer Motion'],
      quick: [
        { label: 'Role', value: 'Frontend & UI/UX' },
        { label: 'Focus', value: 'Performance, clarity, impact' },
        { label: 'Availability', value: 'Freelance & Full-time' },
      ],
    },
    about: {
      tag: 'About',
      title: 'I design useful, readable, and distinctive interfaces.',
      side: 'A single section to quickly understand who I am and the technologies I use.',
      p1: 'I am a creative professional passionate about communication, digital products, and human-centered impact. Through web development, Figma design, and writing, I love building experiences that are aesthetic, clear, and useful.',
      p2: 'Curious and versatile, I explore different ways to tell ideas, convey emotions, and create authentic connections through content and visuals.',
      devTitle: 'Development',
      dev: ['HTML/CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'AdonisJS', 'PostgreSQL'],
      toolsTitle: 'Tools',
      tools: ['Git/GitHub', 'Figma', 'Canva'],
    },
    projects: {
      tag: 'Projects section',
      title: 'Interfaces that convert and stay memorable.',
      side: 'A selection of projects that reflect my approach: clarity, visual impact, and performance.',
      demo: 'Demo',
      code: 'Code',
      items: [
        {
          title: 'Sekisa ye lelo',
          summary: 'A donation platform supporting a charity initiative for underprivileged children.',
          stack: ['UI/UX Design', 'Database', 'Team project'],
          codeLabel: 'Design',
        },
        {
          title: 'Twitter Clone',
          summary: 'A functional Twitter clone with an interactive social feed.',
          stack: ['AdonisJS', 'PostgreSQL', 'Web Frontend'],
        },
        {
          title: 'Previous portfolio (V1)',
          summary: 'The first version of my personal portfolio, used as a base to evolve toward a stronger visual direction.',
          stack: ['HTML/CSS', 'JavaScript', 'Portfolio'],
        },
      ],
    },
    contact: {
      tag: 'Contact',
      title: 'Have a project in mind? Let us talk.',
      intro: 'Describe your needs in a few lines and I will get back to you quickly.',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'your@email.com',
      messagePlaceholder: 'Tell me about your context, goals, and timeline.',
      submit: 'Send message',
      sending: 'Sending...',
      configMissing: 'Missing configuration: add VITE_WEB3FORMS_ACCESS_KEY to your environment.',
      sendError: 'Message sending failed.',
      sendSuccess: 'Message sent successfully. I will reply soon.',
    },
    footer: {
      role: 'Frontend Developer & UI/UX Designer',
      rights: 'All rights reserved.',
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      cv: 'CV',
    },
  },
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

function App() {
  const [language, setLanguage] = useState('fr')
  const [isDark, setIsDark] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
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

  const t = translations[language]

  const projects = useMemo(
    () =>
      t.projects.items.map((project, index) => ({
        ...project,
        ...projectLinks[index],
      })),
    [t],
  )

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme')
    const savedLang = window.localStorage.getItem('language')

    if (savedTheme === 'dark') {
      setIsDark(true)
      document.documentElement.classList.add('dark')
    }

    if (savedLang === 'fr' || savedLang === 'en') {
      setLanguage(savedLang)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    window.localStorage.setItem('language', language)
  }, [language])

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
        message: t.contact.configMissing,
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
        throw new Error(result.message || t.contact.sendError)
      }

      setSubmitState({
        loading: false,
        type: 'success',
        message: t.contact.sendSuccess,
      })
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      setSubmitState({
        loading: false,
        type: 'error',
        message: error.message || t.contact.sendError,
      })
    }
  }

  const currentYear = new Date().getFullYear()

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-8 text-[#111111] dark:text-[#f8f8f8] sm:px-8 md:gap-10 md:px-10 md:py-12">
      <header className="sticky top-3 z-40 border-4 border-[#111111] bg-[#fff9f0] p-3 shadow-[8px_8px_0_#111111] dark:border-[#f8f8f8] dark:bg-[#1f1f1f] dark:shadow-[8px_8px_0_#f8f8f8]">
        <div className="flex items-center justify-between gap-3">
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-2xl leading-none tracking-[0.03em] sm:text-3xl"
            aria-label="Candide logo"
          >
            <span className="inline-flex items-baseline leading-none">
              <span className="-mr-[1px] text-[1.16em] font-black uppercase" style={{ fontFamily: "'Princess Sofia', cursive" }}>C</span>
              <span className="text-[0.95em] font-normal lowercase opacity-95" style={{ fontFamily: "'Playfair Display', serif" }}>a</span>
              <span className="text-[0.95em] font-normal lowercase opacity-95" style={{ fontFamily: "'Josefin Sans', sans-serif" }}>n</span>
              <span className="text-[0.95em] font-normal lowercase opacity-95" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>d</span>
              <span className="text-[0.95em] font-normal lowercase opacity-95" style={{ fontFamily: "'Raleway', sans-serif" }}>i</span>
              <span className="text-[0.95em] font-normal lowercase opacity-95" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>d</span>
              <span className="text-[0.95em] font-normal lowercase opacity-95" style={{ fontFamily: "'Clicker Script', cursive" }}>e</span>
            </span>
            <span className="inline-flex h-7 w-7 items-center justify-center border-2 border-[#111111] bg-[#ffd60a] text-[#111111] dark:border-[#f8f8f8] dark:bg-[#2f6ccf] dark:text-[#f8f8f8] sm:h-8 sm:w-8">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M5 11L8 6L11 10H13L16 6L19 11V17H5V11Z"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="9.2" cy="13.4" r="1.05" fill="currentColor" />
                <circle cx="14.8" cy="13.4" r="1.05" fill="currentColor" />
              </svg>
            </span>
          </a>

          <button
            type="button"
            className="inline-flex items-center border-2 border-[#111111] bg-[#ffd60a] px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] dark:border-[#f8f8f8] dark:bg-[#2f6ccf] md:hidden"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? t.nav.close : t.nav.menu}
          >
            {isMenuOpen ? t.nav.close : t.nav.menu}
          </button>

          <nav className="hidden items-center gap-4 md:flex">
            <a href="#home" className="text-sm font-semibold hover:underline">{t.nav.home}</a>
            <a href="#about" className="text-sm font-semibold hover:underline">{t.nav.about}</a>
            <a href="#projects" className="text-sm font-semibold hover:underline">{t.nav.projects}</a>
            <a href="#contact" className="text-sm font-semibold hover:underline">{t.nav.contact}</a>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <div className="flex items-center gap-1 border-2 border-[#111111] bg-[#fff9f0] p-1 dark:border-[#f8f8f8] dark:bg-[#1f1f1f]">
              <button
                type="button"
                onClick={() => setLanguage('fr')}
                className={`px-2 py-1 text-xs font-bold ${language === 'fr' ? 'bg-[#ffd60a] text-[#111111]' : ''}`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 text-xs font-bold ${language === 'en' ? 'bg-[#3a86ff] text-[#111111]' : ''}`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className="border-2 border-[#111111] bg-[#ff5d5d] px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] dark:border-[#f8f8f8] dark:bg-[#2a2a2a]"
              aria-label={isDark ? t.theme.toggleToLight : t.theme.toggleToDark}
            >
              {isDark ? t.theme.light : t.theme.dark}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="mt-3 border-t-2 border-[#111111] pt-3 dark:border-[#f8f8f8] md:hidden">
            <nav className="grid gap-2">
              <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-sm font-semibold">{t.nav.home}</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-sm font-semibold">{t.nav.about}</a>
              <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-sm font-semibold">{t.nav.projects}</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-sm font-semibold">{t.nav.contact}</a>
            </nav>

            <div className="mt-3 flex items-center gap-2">
              <div className="flex items-center gap-1 border-2 border-[#111111] bg-[#fff9f0] p-1 dark:border-[#f8f8f8] dark:bg-[#1f1f1f]">
                <button
                  type="button"
                  onClick={() => setLanguage('fr')}
                  className={`px-2 py-1 text-xs font-bold ${language === 'fr' ? 'bg-[#ffd60a] text-[#111111]' : ''}`}
                >
                  FR
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 text-xs font-bold ${language === 'en' ? 'bg-[#3a86ff] text-[#111111]' : ''}`}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                className="border-2 border-[#111111] bg-[#ff5d5d] px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] dark:border-[#f8f8f8] dark:bg-[#2a2a2a]"
                aria-label={isDark ? t.theme.toggleToLight : t.theme.toggleToDark}
              >
                {isDark ? t.theme.light : t.theme.dark}
              </button>
            </div>
          </div>
        )}
      </header>

      <motion.section
        id="home"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
        aria-label="Hero portfolio"
        className="relative w-full overflow-hidden border-4 border-[#111111] bg-[#fff9f0] p-6 shadow-[10px_10px_0_#111111] dark:border-[#f8f8f8] dark:bg-[#1f1f1f] dark:shadow-[10px_10px_0_#f8f8f8] sm:p-8 md:p-12"
      >
        <div className="pointer-events-none absolute -left-10 -top-10 h-28 w-28 rounded-full border-4 border-[#111111] bg-[#ff5d5d] dark:border-[#f8f8f8] md:h-36 md:w-36" />
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 border-4 border-[#111111] bg-[#3a86ff] dark:border-[#f8f8f8] md:h-40 md:w-40" />

        <div className="relative z-10 grid items-start gap-10 lg:grid-cols-[1.35fr_0.9fr]">
          <div>
            <motion.p
              variants={popIn}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mb-5 inline-block border-2 border-[#111111] bg-[#ffd60a] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] dark:border-[#f8f8f8] sm:text-sm"
            >
              {t.hero.intro}
            </motion.p>

            <motion.h1
              variants={popIn}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-3xl text-4xl font-medium leading-[0.95] tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif" }}
            >
              {t.hero.name}
            </motion.h1>

            <motion.p
              variants={popIn}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
            >
              {t.hero.subtitle}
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
                className="inline-flex items-center border-2 border-[#111111] bg-[#ff5d5d] px-5 py-3 text-sm font-bold uppercase tracking-[0.06em] text-[#111111] transition-transform duration-150 hover:-translate-y-1 dark:border-[#f8f8f8]"
              >
                {t.hero.cv}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center border-2 border-[#111111] bg-[#3a86ff] px-5 py-3 text-sm font-bold uppercase tracking-[0.06em] text-[#111111] transition-transform duration-150 hover:-translate-y-1 dark:border-[#f8f8f8]"
              >
                {t.hero.contact}
              </a>
            </motion.div>

            <motion.ul
              variants={popIn}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {t.hero.chips.map((chip) => (
                <li key={chip} className="border-2 border-[#111111] bg-[#fff9f0] px-3 py-2 text-sm font-semibold dark:border-[#f8f8f8] dark:bg-[#1f1f1f]">
                  {chip}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.aside
            variants={popIn}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="grid gap-4"
            aria-label="Résumé rapide"
          >
            {t.hero.quick.map((item, index) => (
              <article
                key={item.label}
                className={`border-[3px] border-[#111111] p-4 shadow-[6px_6px_0_#111111] dark:border-[#f8f8f8] dark:shadow-[6px_6px_0_#f8f8f8] ${index === 0 ? 'bg-[#ffd60a] dark:bg-[#e2b500]' : ''} ${index === 1 ? 'bg-[#ff5d5d] dark:bg-[#d14f4f]' : ''} ${index === 2 ? 'bg-[#3a86ff] dark:bg-[#2f6ccf]' : ''}`}
              >
                <p className="text-xs font-bold uppercase tracking-[0.08em]">{item.label}</p>
                <p className="mt-2 text-xl font-black">{item.value}</p>
              </article>
            ))}
          </motion.aside>
        </div>
      </motion.section>

      <motion.section
        id="about"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.1, delayChildren: 0.05 }}
        aria-label={t.about.tag}
        className="w-full border-4 border-[#111111] bg-[#fff9f0] p-6 shadow-[10px_10px_0_#111111] dark:border-[#f8f8f8] dark:bg-[#1f1f1f] dark:shadow-[10px_10px_0_#f8f8f8] sm:p-8 md:p-10"
      >
        <motion.div
          variants={popIn}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="inline-block border-2 border-[#111111] bg-[#ffd60a] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] dark:border-[#f8f8f8] sm:text-sm">
              {t.about.tag}
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              {t.about.title}
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium sm:text-base">{t.about.side}</p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          <motion.div
            variants={popIn}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="border-[3px] border-[#111111] bg-[#fff9f0] p-5 shadow-[7px_7px_0_#111111] dark:border-[#f8f8f8] dark:bg-[#1f1f1f] dark:shadow-[7px_7px_0_#f8f8f8]"
          >
            <p className="text-base leading-relaxed sm:text-lg">{t.about.p1}</p>
            <p className="mt-4 text-base leading-relaxed sm:text-lg">{t.about.p2}</p>
          </motion.div>

          <motion.div
            variants={popIn}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="grid gap-4"
          >
            <article className="border-[3px] border-[#111111] bg-[#3a86ff] p-4 shadow-[6px_6px_0_#111111] dark:border-[#f8f8f8] dark:bg-[#2f6ccf] dark:shadow-[6px_6px_0_#f8f8f8]">
              <p className="text-xs font-bold uppercase tracking-[0.08em]">{t.about.devTitle}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {t.about.dev.map((item) => (
                  <li key={item} className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold text-[#111111] dark:border-[#f8f8f8] dark:bg-[#1f1f1f] dark:text-[#f8f8f8]">
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="border-[3px] border-[#111111] bg-[#ff5d5d] p-4 shadow-[6px_6px_0_#111111] dark:border-[#f8f8f8] dark:bg-[#d14f4f] dark:shadow-[6px_6px_0_#f8f8f8]">
              <p className="text-xs font-bold uppercase tracking-[0.08em]">{t.about.toolsTitle}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {t.about.tools.map((item) => (
                  <li key={item} className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold text-[#111111] dark:border-[#f8f8f8] dark:bg-[#1f1f1f] dark:text-[#f8f8f8]">
                    {item}
                  </li>
                ))}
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
        aria-label={t.projects.tag}
        className="w-full border-4 border-[#111111] bg-[#fff9f0] p-6 shadow-[10px_10px_0_#111111] dark:border-[#f8f8f8] dark:bg-[#1f1f1f] dark:shadow-[10px_10px_0_#f8f8f8] sm:p-8 md:p-10"
      >
        <motion.div
          variants={popIn}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="inline-block border-2 border-[#111111] bg-[#3a86ff] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] dark:border-[#f8f8f8] sm:text-sm">
              {t.projects.tag}
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              {t.projects.title}
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium sm:text-base">{t.projects.side}</p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={popIn}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="group flex h-full flex-col border-[3px] border-[#111111] bg-[#fff9f0] shadow-[7px_7px_0_#111111] dark:border-[#f8f8f8] dark:bg-[#1f1f1f] dark:shadow-[7px_7px_0_#f8f8f8]"
            >
              <div className={`border-b-[3px] border-[#111111] p-4 text-[#111111] dark:border-[#f8f8f8] ${project.color}`}>
                <h3 className="text-2xl font-black leading-tight">{project.title}</h3>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <p className="text-sm leading-relaxed sm:text-base">{project.summary}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="border-2 border-[#111111] bg-[#fff9f0] px-2 py-1 text-xs font-bold uppercase tracking-[0.05em] dark:border-[#f8f8f8] dark:bg-[#1f1f1f]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex gap-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border-2 border-[#111111] bg-[#ffd60a] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-[#111111] transition-transform duration-150 group-hover:-translate-y-1 dark:border-[#f8f8f8]"
                  >
                    {t.projects.demo}
                  </a>
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border-2 border-[#111111] bg-[#fff9f0] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] transition-transform duration-150 group-hover:-translate-y-1 dark:border-[#f8f8f8] dark:bg-[#2a2a2a]"
                  >
                    {project.codeLabel || t.projects.code}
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
        aria-label={t.contact.tag}
        className="w-full border-4 border-[#111111] bg-[#fff9f0] p-6 shadow-[10px_10px_0_#111111] dark:border-[#f8f8f8] dark:bg-[#1f1f1f] dark:shadow-[10px_10px_0_#f8f8f8] sm:p-8 md:p-10"
      >
        <motion.div
          variants={popIn}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-8"
        >
          <p className="inline-block border-2 border-[#111111] bg-[#ff5d5d] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] dark:border-[#f8f8f8] sm:text-sm">
            {t.contact.tag}
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm font-medium sm:text-base">
            {t.contact.intro}
          </p>
        </motion.div>

        <motion.form
          variants={popIn}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          onSubmit={handleSubmit}
          className="grid gap-4 md:grid-cols-2"
        >
          <label className="flex flex-col gap-2 text-sm font-bold uppercase tracking-[0.06em]">
            {t.contact.name}
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              autoComplete="name"
              className="border-[3px] border-[#111111] bg-[#fff9f0] px-3 py-3 text-base font-medium normal-case outline-none transition-transform duration-150 focus:-translate-y-1 dark:border-[#f8f8f8] dark:bg-[#1f1f1f]"
              placeholder={t.contact.namePlaceholder}
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-bold uppercase tracking-[0.06em]">
            {t.contact.email}
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
              className="border-[3px] border-[#111111] bg-[#fff9f0] px-3 py-3 text-base font-medium normal-case outline-none transition-transform duration-150 focus:-translate-y-1 dark:border-[#f8f8f8] dark:bg-[#1f1f1f]"
              placeholder={t.contact.emailPlaceholder}
            />
          </label>

          <label className="md:col-span-2 flex flex-col gap-2 text-sm font-bold uppercase tracking-[0.06em]">
            {t.contact.message}
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="resize-y border-[3px] border-[#111111] bg-[#fff9f0] px-3 py-3 text-base font-medium normal-case outline-none transition-transform duration-150 focus:-translate-y-1 dark:border-[#f8f8f8] dark:bg-[#1f1f1f]"
              placeholder={t.contact.messagePlaceholder}
            />
          </label>

          <input type="hidden" name="botcheck" value="" />

          <div className="md:col-span-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={submitState.loading}
              className="border-[3px] border-[#111111] bg-[#ffd60a] px-5 py-3 text-sm font-black uppercase tracking-[0.06em] text-[#111111] transition-transform duration-150 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#f8f8f8]"
            >
              {submitState.loading ? t.contact.sending : t.contact.submit}
            </button>

            {submitState.message && (
              <p
                className={`border-2 border-[#111111] px-3 py-2 text-sm font-semibold text-[#111111] dark:border-[#f8f8f8] ${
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
        className="w-full border-4 border-[#111111] bg-[#fff9f0] p-6 shadow-[10px_10px_0_#111111] dark:border-[#f8f8f8] dark:bg-[#1f1f1f] dark:shadow-[10px_10px_0_#f8f8f8] sm:p-8"
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-2xl font-black leading-tight">Candide Malale</p>
            <p className="mt-2 text-sm font-medium sm:text-base">{t.footer.role}</p>
          </div>

          <ul className="flex flex-wrap gap-2">
            <li>
              <a
                href="mailto:cnddkhb432@gmail.com"
                className="inline-flex border-2 border-[#111111] bg-[#ffd60a] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-[#111111] transition-transform duration-150 hover:-translate-y-1 dark:border-[#f8f8f8]"
              >
                {t.footer.email}
              </a>
            </li>
            <li>
              <a
                href="tel:+243988052705"
                className="inline-flex border-2 border-[#111111] bg-[#ff5d5d] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-[#111111] transition-transform duration-150 hover:-translate-y-1 dark:border-[#f8f8f8]"
              >
                0988052705
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Cndd-k2"
                target="_blank"
                rel="noreferrer"
                className="inline-flex border-2 border-[#111111] bg-[#3a86ff] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-[#111111] transition-transform duration-150 hover:-translate-y-1 dark:border-[#f8f8f8]"
              >
                {t.footer.github}
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/candide-malale-5b7058259/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex border-2 border-[#111111] bg-[#fff9f0] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] transition-transform duration-150 hover:-translate-y-1 dark:border-[#f8f8f8] dark:bg-[#2a2a2a]"
              >
                {t.footer.linkedin}
              </a>
            </li>
            <li>
              <a
                href="/cv/CV_2026-05-29_Candide_Kihumba.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex border-2 border-[#111111] bg-[#ffd60a] px-3 py-2 text-xs font-bold uppercase tracking-[0.05em] text-[#111111] transition-transform duration-150 hover:-translate-y-1 dark:border-[#f8f8f8]"
              >
                {t.footer.cv}
              </a>
            </li>
          </ul>
        </div>

        <p className="mt-5 border-t-2 border-[#111111] pt-4 text-xs font-medium uppercase tracking-[0.06em] dark:border-[#f8f8f8]">
          © {currentYear} Candide Malale. {t.footer.rights}
        </p>
      </motion.footer>
    </main>
  )
}

export default App
