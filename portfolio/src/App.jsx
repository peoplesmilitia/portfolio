import { useState } from 'react'
import {
  Mail,
  Check,
  Copy,
  MapPin,
  ExternalLink,
  Terminal,
  GraduationCap,
  Award,
  FileText,
  BadgeCheck,
  Image as ImageIcon,
  Braces,
  Database,
  Server,
  ShieldCheck,
  KeyRound,
  Workflow,
  Sparkles,
  BarChart3,
  Cloud,
  Globe,
} from 'lucide-react'
import profileImg from './assets/profile.png'

function GithubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedinIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

const PROJECTS = [
  {
    title: 'EarthBnB',
    category: 'Full-Stack',
    tagline: 'JWT Auth • Property Search • Deployed on Vercel & Render',
    description:
      'Full-stack rental booking platform featuring JWT authentication, property search & filtering, booking availability, and host analytics. Deployed with a React frontend on Vercel, Django REST API on Render, and Neon PostgreSQL.',
    note: 'Note: Free-tier backend may take ~1 min to wake up on first load.',
    stack: ['Django REST', 'React', 'PostgreSQL', 'JWT', 'Vercel', 'Render'],
    github: 'https://github.com/peoplesmilitia/earthbnb-django-react',
    demo: 'https://earthbnb-django-react.vercel.app',
    preview: '/previews/earthbnb.gif',
  },
  {
    title: 'Northwind Inventory System',
    category: '.NET',
    tagline: 'CRUD • Relational Data • EF Core',
    description:
      'Inventory management application built with .NET and Entity Framework Core for handling products, categories, and relational data operations.',
    stack: ['.NET', 'EF Core', 'C#', 'SQL Server'],
    github: 'https://github.com/peoplesmilitia/northwind-inventory-dotnet-efcore',
    demo: '',
    preview: '/previews/northwind.gif',
  },
  {
    title: 'Event gRPC Microservice',
    category: '.NET',
    tagline: 'Distributed Service • Strongly-Typed RPC',
    description:
      'Lightweight distributed microservice using .NET and gRPC for fast, strongly-typed service-to-service communication.',
    stack: ['.NET', 'gRPC', 'C#', 'Protobuf'],
    github: 'https://github.com/peoplesmilitia/event-grpc-microservice-dotnet',
    demo: '',
    preview: '/previews/grpc.gif',
  },
  {
    title: 'Gig Economy Tracker',
    category: 'Mobile',
    tagline: 'Route Guards • 401 Session Handling • Work-Proof Photos',
    description:
      'Cross-platform React Native (Expo) app for tracking shifts, earnings, and work-proof photos with route guards, form validation, and HTTP 401 session-expiry handling via REST API integration.',
    stack: ['React Native', 'Expo', 'REST API'],
    github: 'https://github.com/peoplesmilitia/gig-tracker-react-native',
    demo: '',
    preview: '/previews/gig-economy-ui.gif',
  },
  {
    title: 'IMDb Revenue Analysis',
    category: 'Data',
    tagline: 'Exploratory Data Analysis • Top 1,000 Films',
    description:
      'Exploratory data analysis examining box office revenue and critic reviews across genres in the IMDb Top 1,000 dataset.',
    stack: ['Python', 'pandas', 'NumPy', 'Matplotlib'],
    github: 'https://github.com/peoplesmilitia/imdb-revenue-analysis-python',
    demo: '',
    preview: '/previews/Movie_Genre.gif',
  },
  {
    title: 'MAUI Blazor Hybrid App',
    category: '.NET',
    tagline: 'Native Device APIs • SecureStorage Auth',
    description:
      'Cross-platform hybrid app combining .NET MAUI and Blazor with native device integrations, SecureStorage auth flows, and theme preferences.',
    stack: ['.NET MAUI', 'Blazor Hybrid', 'C#'],
    github: 'https://github.com/peoplesmilitia/MAUI-Blazor-Hybrid-app',
    demo: '',
    preview: '/previews/Maui-blazor.gif',
  },
]

const STACK_GROUPS = [
  {
    category: 'Languages',
    icon: Braces,
    items: [
      { name: 'C#', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg' },
      { name: 'Python', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
      { name: 'JavaScript', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
      { name: 'SQL', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg' },
    ],
  },
  {
    category: 'Backend & Web',
    icon: Server,
    items: [
      { name: '.NET', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg' },
      { name: 'gRPC', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/grpc/grpc-plain.svg', invert: true },
      { name: 'Django', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg', invert: true },
      { name: 'React', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      { name: 'Blazor', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blazor/blazor-original.svg' },
      { name: 'React Native', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
    ],
  },
  {
    category: 'Data Science',
    icon: BarChart3,
    items: [
      { name: 'Pandas', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg' },
      { name: 'NumPy', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg' },
      { name: 'Matplotlib', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg' },
      { name: 'Jupyter', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg' },
    ],
  },
  {
    category: 'Data & Auth',
    icon: Database,
    items: [
      { name: 'EF Core', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/entityframeworkcore/entityframeworkcore-original.svg' },
      { name: 'PostgreSQL', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
      { name: 'SQL Server', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg', invert: true },
      { name: 'SQLite', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg' },
      { name: 'JWT', icon: KeyRound, color: 'text-amber-400' },
      { name: 'OIDC', icon: ShieldCheck, color: 'text-emerald-400' },
    ],
  },
  {
    category: 'Daily Tools',
    icon: Workflow,
    items: [
      { name: 'Git', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
      { name: 'xUnit', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg' },
      { name: 'pytest', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytest/pytest-original.svg' },
      { name: 'Vitest', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitest/vitest-original.svg' },
      { name: 'Postman', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
      { name: 'Vercel', icon: Globe, color: 'text-zinc-200' },
      { name: 'Render', icon: Cloud, color: 'text-emerald-400' },
      { name: 'Gemini', icon: Sparkles, color: 'text-sky-400' },
    ],
  },
]

const CERTIFICATIONS = [
  {
    title: 'Introduction to Containers w/ Docker, Kubernetes & OpenShift',
    issuer: 'IBM • Coursera',
    date: 'Aug 2026',
    url: '',
  },
  {
    title: 'The Full Stack',
    issuer: 'Meta • Coursera',
    date: 'Aug 2026',
    url: '',
  },
  {
    title: 'Django Application Development with SQL and Databases',
    issuer: 'IBM • Coursera',
    date: 'Aug 2026',
    url: '',
  },
  {
    title: 'Developing Back-End Apps with Node.js and Express',
    issuer: 'IBM • Coursera',
    date: 'Jul 2026',
    url: '',
  },
  {
    title: 'Developing Front-End Apps with React',
    issuer: 'IBM • Coursera',
    date: 'Jun 2026',
    url: '',
  },
  {
    title: 'Introduction to Cloud Computing',
    issuer: 'IBM • Coursera',
    date: 'Jun 2026',
    url: '',
  },
]

const HONOURS = [
  {
    title: "Dean's Honour Roll (3x)",
    issuer: 'Northern Alberta Institute of Technology',
    detail: 'Software Development Diploma • Academic Excellence Recognition',
  },
]

const CATEGORIES = ['All', 'Full-Stack', '.NET', 'Mobile', 'Data']

const EMAIL = 'avi8a3@gmail.com'
const GPA = '3.84 / 4.0'

function ProjectPreview({ project }) {
  const [imgError, setImgError] = useState(false)
  const isPortrait = project.preview.includes('gig-economy-ui')

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/90 shadow-lg">
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/60 px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
        </div>
        <span className="font-mono text-[10px] text-zinc-500 truncate max-w-[70%]">
          {project.preview.replace('/previews/', '')}
        </span>
      </div>

      <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
        {!imgError ? (
          <img
            src={project.preview}
            alt={`${project.title} preview`}
            onError={() => setImgError(true)}
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
              isPortrait ? 'object-contain' : 'object-cover'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 text-emerald-400">
              <ImageIcon className="h-5 w-5" />
            </div>
            <p className="font-mono text-xs text-zinc-400">
              Preview coming soon
            </p>
            <p className="font-mono text-[10px] text-zinc-600">
              Drop file at public{project.preview}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [copied, setCopied] = useState(false)
  const [isHolo, setIsHolo] = useState(true)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false })

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height
    setTilt({
      rotateX: (0.5 - py) * 16,
      rotateY: (px - 0.5) * 16,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false })
  }

  return (
    <div className="min-h-screen text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#"
            className="font-mono text-sm font-semibold tracking-tight text-white hover:text-emerald-400 transition-colors"
          >
            peoplesmilitia
          </a>
          <nav className="flex items-center gap-6 text-sm text-zinc-400">
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#credentials" className="hover:text-white transition-colors">
              Credentials
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <section className="grid gap-12 py-20 md:grid-cols-12 md:items-center md:py-28">
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Open to Summer 2027 Internships
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Hey, I&apos;m <span className="text-emerald-400">Aviral</span>.
              </h1>
              <p className="font-mono text-sm text-zinc-400 sm:text-base">
                Software Development Student at NAIT
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-zinc-400">
              I enjoy coding as a hobby and love building projects from scratch to bring ideas to life across full stack web apps, backend APIs, and mobile apps. When I&apos;m not writing code or digging into data, you&apos;ll probably find me gaming :)
            </p>

            <div className="flex flex-col gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-medium text-zinc-950 hover:bg-emerald-400 transition-colors"
                >
                  View Projects
                </a>
                <a
                  href="/Aviral-Singh-Resume-2027.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2.5 text-sm font-medium text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  Resume
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://github.com/peoplesmilitia"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/aviral-singh-chhachhiya/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href="#credentials"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-xs font-medium text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                >
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Credentials
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col items-center md:items-end">
            <div className="flex w-full max-w-[18rem] sm:max-w-xs flex-col items-center">
              <button
                type="button"
                onClick={() => setIsHolo((prev) => !prev)}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                aria-label={isHolo ? 'Show actual photo' : 'Show hologram mode'}
                style={{
                  transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                  transition: tilt.active
                    ? 'transform 0.08s ease-out'
                    : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                  transformStyle: 'preserve-3d',
                }}
                className={`relative w-full rounded-3xl border p-3 text-left cursor-pointer backdrop-blur-md transition-colors duration-300 ${
                  isHolo
                    ? 'border-emerald-400/50 bg-emerald-950/15 shadow-[0_25px_70px_-12px_rgba(16,185,129,0.5)]'
                    : 'border-zinc-800 bg-zinc-900/60 shadow-[0_25px_60px_-15px_rgba(16,185,129,0.22)]'
                }`}
              >
                <div
                  className={`pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-cyan-400/25 via-transparent to-emerald-400/25 transition-opacity duration-500 ${
                    isHolo ? 'opacity-100' : 'opacity-20'
                  }`}
                />

                <div
                  className={`relative aspect-[4/5] overflow-hidden rounded-2xl border bg-zinc-950 transition-colors duration-300 ${
                    isHolo ? 'border-emerald-400/40' : 'border-zinc-800/80'
                  }`}
                >
                  <span
                    className={`pointer-events-none absolute left-2 top-2 z-20 h-4 w-4 border-l-2 border-t-2 border-cyan-300/90 transition-opacity duration-300 ${
                      isHolo ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute right-2 top-2 z-20 h-4 w-4 border-r-2 border-t-2 border-cyan-300/90 transition-opacity duration-300 ${
                      isHolo ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute bottom-2 left-2 z-20 h-4 w-4 border-l-2 border-b-2 border-emerald-400/90 transition-opacity duration-300 ${
                      isHolo ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute bottom-2 right-2 z-20 h-4 w-4 border-r-2 border-b-2 border-emerald-400/90 transition-opacity duration-300 ${
                      isHolo ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <img
                    src={profileImg}
                    alt="Aviral Singh Chhachhiya"
                    className={`h-full w-full object-cover transition-all duration-500 ${
                      isHolo
                        ? 'animate-holo holo-chromatic opacity-85'
                        : 'opacity-100'
                    }`}
                  />

                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-500/30 via-cyan-400/10 to-transparent transition-opacity duration-500 ${
                      isHolo ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <div
                    className={`scanlines pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                      isHolo ? 'opacity-70' : 'opacity-0'
                    }`}
                  />

                  <div
                    className={`animate-scanbeam pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-cyan-300/30 to-transparent transition-opacity duration-300 ${
                      isHolo ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <div
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      opacity: tilt.active ? 1 : 0,
                      background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.22) 0%, rgba(16, 185, 129, 0.14) 28%, rgba(34, 211, 238, 0.08) 48%, transparent 72%)`,
                    }}
                  />

                  <div
                    style={{ transform: 'translateZ(20px)' }}
                    className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-zinc-950/85 px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-sm"
                  >
                    <MapPin className="h-3 w-3 text-emerald-400" />
                    Edmonton, AB • MST
                  </div>
                </div>
              </button>

              <div className="mt-4 flex flex-col items-center gap-1.5">
                <div
                  className={`h-2.5 w-52 rounded-full blur-xl transition-colors duration-500 ${
                    isHolo ? 'bg-emerald-400/35' : 'bg-emerald-500/15'
                  }`}
                />
                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  {isHolo ? 'Click to reveal photo' : 'Click for hologram'}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="py-16 border-t border-zinc-800/80">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                01 // Projects
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                Selected Work
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    activeCategory === category
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : 'border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 space-y-6">
            {filteredProjects.map((project, index) => (
              <article
                key={project.title}
                className="group grid gap-8 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-all hover:border-emerald-500/40 hover:bg-zinc-900/65 md:grid-cols-12 md:items-center md:p-8"
              >
                <div className="md:col-span-6 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>{project.category}</span>
                      <span className="text-zinc-600">•</span>
                      <span className="text-zinc-500">
                        {String(index + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-emerald-300 transition-colors sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="font-mono text-xs text-zinc-400">
                      {project.tagline}
                    </p>

                    <p className="text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>

                    {project.note && (
                      <p className="font-mono text-xs text-white">
                        {project.note}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-xs font-medium text-zinc-950 hover:bg-emerald-400 transition-colors"
                      >
                        Open App
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-950/80 px-4 py-2 text-xs font-medium text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      View Source
                    </a>
                  </div>
                </div>

                <div className="md:col-span-6">
                  <ProjectPreview project={project} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="py-16 border-t border-zinc-800/80">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                  02 // About & Stack
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  What I Build With
                </h2>
                <div className="mt-4 max-w-xl space-y-4 text-zinc-400 leading-relaxed">
                  <p>
                    I&apos;m a Software Development student at NAIT based in Edmonton, looking for a Summer 2027 internship.
                  </p>
                  <p>
                    I build and deploy full stack web apps, backend APIs, and cross platform mobile apps, and I also enjoy digging into data analysis and writing tests that keep things reliable. Most of my work lives in C#, Python, and JavaScript, and I like keeping code clean, readable, and practical.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-2 text-emerald-400">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Northern Alberta Institute of Technology
                      </h3>
                      <p className="text-xs text-zinc-400">
                        Software Development Diploma
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 text-zinc-300">
                    GPA: <span className="text-emerald-400">{GPA}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/90 shadow-lg">
              <div className="flex items-center gap-2 border-b border-zinc-800/80 bg-zinc-900/60 px-4 py-3 font-mono text-xs text-zinc-400 sm:text-sm">
                <Terminal className="h-4 w-4 text-emerald-400" />
                <span>peoplesmilitia@stack ~ %</span>
                <span className="inline-block h-3.5 w-2 bg-emerald-400/80 animate-pulse" />
              </div>
              <div className="divide-y divide-zinc-800/70 p-5 sm:p-6">
                {STACK_GROUPS.map((group) => {
                  const GroupIcon = group.icon
                  return (
                    <div key={group.category} className="py-4 first:pt-0 last:pb-0">
                      <div className="mb-3 flex items-center gap-2 font-mono text-xs font-medium text-emerald-400">
                        <GroupIcon className="h-3.5 w-3.5" />
                        <span>{group.category}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => {
                          const ItemIcon = item.icon
                          return (
                            <span
                              key={item.name}
                              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-500/40 hover:bg-zinc-900"
                            >
                              {item.img ? (
                                <img
                                  src={item.img}
                                  alt={item.name}
                                  className={`h-3.5 w-3.5 object-contain ${item.invert ? 'brightness-0 invert' : ''}`}
                                />
                              ) : (
                                <ItemIcon className={`h-3.5 w-3.5 ${item.color}`} />
                              )}
                              <span>{item.name}</span>
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="credentials" className="py-16 border-t border-zinc-800/80">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              03 // Certifications & Honours
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
              Credentials & Recognition
            </h2>
          </div>

          <div className="mt-8 space-y-8">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-500">
                Honours
              </p>
              <div className="grid gap-4">
                {HONOURS.map((honour) => (
                  <div
                    key={honour.title}
                    className="flex flex-col gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-emerald-400">
                        <Award className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {honour.title}
                        </h3>
                        <p className="text-sm text-zinc-400">{honour.issuer}</p>
                        <p className="mt-1 font-mono text-xs text-emerald-300">
                          {honour.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Selected Certifications (6 of 15)
                </p>
                <a
                  href="https://www.linkedin.com/in/aviral-singh-chhachhiya/details/certifications/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  View all on LinkedIn
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition-colors hover:border-emerald-500/40 hover:bg-zinc-900/70"
                  >
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-emerald-400">
                        <BadgeCheck className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          {cert.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          {cert.issuer}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-zinc-500">
                          Issued {cert.date}
                        </p>
                      </div>
                    </div>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${cert.title} credential`}
                        className="text-zinc-400 hover:text-emerald-400 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer
          id="contact"
          className="border-t border-zinc-800/80 py-16 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            04 // Contact
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
            Let&apos;s Connect
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-zinc-400">
            Currently looking for a Summer 2027 Software Developer Internship.
            Feel free to reach out!
          </p>

          <div className="mt-6 flex justify-center">
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-2.5 font-mono text-xs text-zinc-200 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors cursor-pointer"
            >
              <Mail className="h-4 w-4 text-emerald-400" />
              <span>{EMAIL}</span>
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4 text-zinc-400" />
              )}
            </button>
          </div>

          <p className="mt-12 font-mono text-xs text-zinc-500">
            © {new Date().getFullYear()} Aviral Singh Chhachhiya • peoplesmilitia
          </p>
        </footer>
      </main>
    </div>
  )
}