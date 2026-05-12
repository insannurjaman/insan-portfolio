import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Box,
  Braces,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleDot,
  Command,
  Download,
  ExternalLink,
  FileText,
  Filter,
  Gauge,
  Layers3,
  Mail,
  Menu,
  MousePointer2,
  PanelRightOpen,
  Search,
  ShieldCheck,
  Sparkles,
  SquareStack,
  Workflow,
  X,
  Zap,
} from 'lucide-react'

const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Systems', href: '#systems' },
  { label: 'AI', href: '#ai' },
  { label: 'Writing', href: '#writing' },
  { label: 'About', href: '#/about' },
]

const RESUME_URL = 'https://drive.google.com/file/d/10uuepUwDwHNh-0XaiBb7trzl6pk2YHmV/view'
const SAPHYTE_MEDIUM_URL = 'https://medium.com/@hello.insanz/redesigning-the-kyc-verification-process-for-saphyte-crm-8d2489e6f67b'
const SAPHYTE_CLIENT_PROTO_URL = 'https://www.figma.com/proto/COQDPLUwL5Uloq2VwmNGtL/Saphyte-UI-UX-Challenge?page-id=300%3A127640&node-id=321-143118&viewport=293%2C261%2C0.41&t=3l0LDBT16RklTQXk-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=300%3A127643'
const SAPHYTE_ADMIN_PROTO_URL = 'https://www.figma.com/proto/COQDPLUwL5Uloq2VwmNGtL/Saphyte-UI-UX-Challenge?page-id=300%3A127641&node-id=321-156659&viewport=2093%2C277%2C0.18&t=wT7KpbWW1YInZB2o-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=321%3A156659&show-proto-sidebar=1'

const metrics = [
  { value: '6+', label: 'years designing digital products', accent: 'Experience' },
  { value: 'SaaS · Fintech · CRM · AI', label: 'core domains for complex product work', accent: 'Domains' },
  { value: '200+', label: 'Pixel Round installs in the first month', accent: 'Builder proof' },
  { value: '4.9', label: 'average Figma plugin rating', accent: 'Quality' },
  { value: '+4%', label: 'OTP push notification success-rate improvement', accent: 'Impact' },
]

const projects = [
  {
    id: 'saphyte',
    title: 'Saphyte / Loyica',
    subtitle: 'Enterprise CRM, KYC & Back Office Platform',
    description:
      'Redesigned a fragmented KYC verification flow across client portal and admin back office, improving status clarity, rejection feedback, and review efficiency.',
    tags: ['Enterprise SaaS', 'CRM', 'KYC', 'Back Office', 'Compliance UX'],
    impact: '3-day product design challenge',
    status: 'Portfolio case study',
    url: '#/case-studies/saphyte',
    featured: true,
  },
  {
    id: 'tictag',
    title: 'Tictag Insight Agent',
    subtitle: 'AI analytics assistant',
    description:
      'Designed an AI-powered insight assistant that helps operators move from dashboard hunting to evidence-backed decisions.',
    tags: ['AI UX', 'Analytics', 'Dashboard', 'Decision Support'],
    impact: 'Evidence-backed AI insights',
    status: 'AI case study',
    url: '#/case-studies/tictag-insight-agent',
    featured: true,
  },
  {
    id: 'game-store',
    title: 'Game Store & Admin Portal',
    subtitle: 'Game commerce and publisher admin experience',
    description:
      'Designed a game store and admin portal experience covering product discovery, game detail pages, checkout, publishing flows, dashboard, and usability testing.',
    tags: ['E-commerce', 'Admin Portal', 'UX Research', 'Checkout'],
    impact: 'SUS score: 73',
    status: 'Published case study',
    url: 'https://insandesign.framer.website/game-store-admin-portal',
  },
  {
    id: 'otp',
    title: 'Improve OTP Push Notification',
    subtitle: 'Authentication flow and motion-led onboarding',
    description:
      'Improved the OTP push notification experience by helping users understand where to open and confirm authentication inside the Tokopedia app.',
    tags: ['Authentication', 'Mobile UX', 'Motion Design'],
    impact: '+4% success rate',
    status: 'Published case study',
    url: 'https://insandesign.framer.website/improve-otp-push-notification',
  },
  {
    id: 'pixel-round',
    title: 'Pixel Round',
    subtitle: 'Figma plugin for pixel-perfect design handoff',
    description:
      'Built a Figma plugin that automatically fixes decimal values across frames, layers, text, and components to improve design precision and developer handoff.',
    tags: ['Figma Plugin', 'Design Tooling', 'Design Systems'],
    impact: '200+ installs · 4.9 rating',
    status: 'Plugin case study',
    url: 'https://insandesign.framer.website/pixel-round',
  },
]

const processSteps = [
  {
    icon: Search,
    title: 'Diagnose',
    description:
      'Identify where users lose clarity: unclear statuses, hidden dependencies, overloaded screens, slow decisions, or broken mental models.',
  },
  {
    icon: Workflow,
    title: 'Structure',
    description: 'Turn messy workflows into clear journeys, information architecture, and decision flows.',
  },
  {
    icon: MousePointer2,
    title: 'Prototype',
    description: 'Explore solutions through wireframes, high-fidelity UI, realistic prototypes, and interaction patterns.',
  },
  {
    icon: Gauge,
    title: 'Validate',
    description: 'Evaluate decisions through usability testing, stakeholder feedback, analytics, or session recordings.',
  },
  {
    icon: SquareStack,
    title: 'Systemize',
    description: 'Convert solutions into reusable components, tokens, states, and scalable design system rules.',
  },
]

const systemCards = [
  {
    icon: Braces,
    title: 'Design Tokens',
    description: 'Color, typography, spacing, radius, shadows, and semantic variables for product-wide consistency.',
  },
  {
    icon: Layers3,
    title: 'Component Systems',
    description: 'Buttons, forms, tables, filters, empty states, badges, drawers, modals, and dashboard patterns.',
  },
  {
    icon: Box,
    title: 'Multi-brand UI',
    description: 'Reusable systems that support different brands, themes, products, and enterprise contexts.',
  },
  {
    icon: PanelRightOpen,
    title: 'Dev Handoff',
    description: 'Cleaner Figma files, documented states, responsive behavior, and implementation-friendly patterns.',
  },
]

const aiCards = [
  {
    title: 'Context-aware AI',
    description: 'AI should understand the current screen, filters, user role, and active workflow.',
  },
  {
    title: 'Evidence-backed answers',
    description: 'AI outputs should link back to source data, charts, records, product states, or user actions.',
  },
  {
    title: 'Human control',
    description: 'Users should be able to review, adjust, approve, reject, or refine AI recommendations.',
  },
  {
    title: 'Clear failure states',
    description: 'When AI cannot answer, the interface should explain why and suggest the next best action.',
  },
]

const articles = [
  ['The Best 3 Ways to Exercise Your Problem-Solving Skills', 'Problem Solving', 'Practical exercises for stronger product thinking.'],
  ['The Best 5 Ways to Building An Effective Design System Team', 'Design Systems', 'How teams can maintain quality at scale.'],
  ['Design System 101', 'Foundations', 'Core principles behind reusable product UI.'],
  ['Growing your empathy skills', 'Research', 'A practical view of empathy in product design.'],
  ['Importance of Context in Design', 'UX Thinking', 'Why good decisions depend on better context.'],
]

const commandItems = [
  ['Selected Work', '#work', 'Jump to curated case studies'],
  ['Design Systems', '#systems', 'Tokens, components, and handoff'],
  ['AI Product Design', '#ai', 'Context, trust, and evidence'],
  ['About', '#/about', 'Profile, strengths, and working style'],
  ['Resume', RESUME_URL, 'Open resume in Google Drive'],
  ['Email Insan', 'mailto:hello.insanz@gmail.com', 'Start a conversation'],
  ['LinkedIn', 'https://www.linkedin.com/in/insannurjaman/', 'Open profile'],
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

function SectionHeader({ eyebrow, title, description, align = 'center' }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={cn('mb-12 max-w-3xl', align === 'center' ? 'mx-auto text-center' : 'text-left')}
    >
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-indigo-300/90">{eyebrow}</p>
      <h2 className="text-balance text-4xl font-semibold tracking-[-0.055em] text-white md:text-6xl">{title}</h2>
      {description ? <p className="mt-5 text-base leading-8 text-slate-400 md:text-lg">{description}</p> : null}
    </motion.div>
  )
}

function Button({ children, variant = 'primary', href = '#work', onClick, className = '' }) {
  const styles = {
    primary:
      'bg-white text-slate-950 shadow-[0_0_42px_rgba(255,255,255,0.16)] hover:bg-indigo-50 hover:shadow-[0_0_60px_rgba(114,112,255,0.2)]',
    secondary: 'border border-white/10 bg-white/[0.045] text-slate-100 hover:border-white/20 hover:bg-white/[0.08]',
    ghost: 'text-slate-300 hover:text-white hover:bg-white/[0.05]',
  }
  const isExternal = href?.startsWith('http')

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          'inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold leading-none transition duration-300 sm:w-auto',
          styles[variant],
          className,
        )}
      >
        {children}
      </button>
    )
  }

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className={cn(
        'inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold leading-none transition duration-300 sm:w-auto',
        styles[variant],
        className,
      )}
    >
      {children}
    </a>
  )
}

function CommandPalette({ open, onClose }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-24 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
            className="glass w-full max-w-2xl overflow-hidden rounded-[1.75rem]"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-4">
              <Search className="h-5 w-5 text-slate-500" />
              <input
                autoFocus
                placeholder="Search work, systems, AI, contact..."
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              />
              <button className="rounded-full border border-white/10 p-2 text-slate-400 hover:text-white" onClick={onClose} aria-label="Close command palette">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-3">
              {commandItems.map(([label, href, description]) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  onClick={onClose}
                  className="group flex items-center justify-between rounded-2xl px-4 py-3 transition hover:bg-white/[0.055]"
                >
                  <span>
                    <span className="block text-sm font-semibold text-white">{label}</span>
                    <span className="mt-1 block text-xs text-slate-500">{description}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-600 transition group-hover:text-indigo-300" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#070A0F]/75 backdrop-blur-2xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#/" className="group inline-flex items-center gap-3">
            <span className="relative grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/[0.045] text-sm font-black text-white shadow-2xl shadow-indigo-500/10">
              <span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent" />
              IP
            </span>
            <span className="hidden sm:block">
              <span className="block text-sm font-semibold leading-none text-white">Insan Pratama</span>
              <span className="mt-1 block text-xs text-slate-500">Product Designer</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.035] p-1 lg:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="rounded-full px-4 py-2 text-sm text-slate-400 transition hover:bg-white/[0.06] hover:text-white">
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => setCommandOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs font-medium text-slate-400 transition hover:text-white"
            >
              <Command className="h-3.5 w-3.5" />⌘K Search
            </button>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-indigo-50">
              <Download className="h-4 w-4" /> Resume
            </a>
          </div>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 md:hidden"
            aria-label="Open menu"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-white/[0.06] bg-[#070A0F]/95 px-5 py-4 md:hidden"
            >
              <div className="grid gap-2">
                {navItems.map((item) => (
                  <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-sm text-slate-300">
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </>
  )
}

function MiniMetric({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3">
      <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  )
}

function CommandCenter() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 28 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.18, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      <div className="absolute -inset-8 rounded-[3rem] bg-indigo-500/10 blur-3xl" />
      <div className="glass card-glow relative overflow-hidden rounded-[2.2rem] p-4 md:p-5">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />

        <div className="relative overflow-hidden rounded-[1.7rem] border border-white/[0.08] bg-[#07101B]/88">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.34em] text-slate-500">Portfolio OS</p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.035em] text-white">Clarity Command Center</h3>
            </div>
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>
          </div>

          <div className="grid gap-4 p-4 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-500/15 text-indigo-200">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">KYC Review Flow</p>
                      <p className="text-xs text-slate-500">Client portal → Back office</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-200">Clear</span>
                </div>
                <div className="space-y-2">
                  {['Submitted', 'Under review', 'Need action'].map((item, index) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#070A0F]/60 px-3 py-2.5">
                      <span className={cn('h-2.5 w-2.5 rounded-full', index === 0 ? 'bg-emerald-300' : index === 1 ? 'bg-indigo-300' : 'bg-amber-300')} />
                      <span className="text-xs font-medium text-slate-300">{item}</span>
                      <span className="ml-auto text-[11px] text-slate-600">{index === 0 ? 'Done' : index === 1 ? 'Now' : 'Next'}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <MiniMetric label="Plugin" value="200+ installs" />
                <MiniMetric label="OTP" value="+4% success" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-3xl border border-sky-300/10 bg-sky-400/[0.04] p-4">
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-sky-400/15 text-sky-200">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">AI Insight Agent</p>
                    <p className="text-xs text-slate-500">Grounded answer with evidence</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-white/[0.05] p-4 text-sm leading-6 text-slate-300">
                  Revenue dropped in 2 stores after campaign ended. Evidence points to lower repeat visits, not checkout errors.
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['Source: chart', 'Filter aware', 'Action plan'].map((chip) => (
                    <span key={chip} className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-[11px] text-slate-400">{chip}</span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Design tokens</p>
                  <Sparkles className="h-4 w-4 text-indigo-300" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {['Color', 'Space', 'Type', 'Radius', 'States', 'Theme'].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/[0.07] bg-[#070A0F]/55 p-3 text-center text-[11px] font-semibold text-slate-300">{item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid border-t border-white/[0.08] bg-white/[0.025] sm:grid-cols-3">
            {['Problem mapped', 'Insight validated', 'System shipped'].map((item, index) => (
              <div key={item} className="flex items-center gap-3 border-white/[0.08] px-5 py-4 sm:border-r last:border-r-0">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-xs font-black text-slate-950">{index + 1}</span>
                <span className="text-xs font-semibold text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function Hero() {
  return (
    <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24 lg:grid-cols-[0.92fr_1.08fr]">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-indigo-400/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-indigo-200">
          <Zap className="h-3.5 w-3.5" /> Product Designer · SaaS · Fintech · AI
        </div>
        <h1 className="text-balance text-[3.7rem] font-semibold leading-[0.9] tracking-[-0.078em] text-white sm:text-7xl md:text-8xl lg:text-[6.2rem]">
          Designing clarity for complex products.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400 md:text-xl">
          I design business-critical products where workflows, data, and decisions can easily become overwhelming — from CRM platforms and KYC flows to analytics dashboards, admin portals, AI assistants, and scalable design systems.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href="#work">View Work <ArrowRight className="h-4 w-4" /></Button>
          <Button href={RESUME_URL} variant="secondary">Resume <Download className="h-4 w-4" /></Button>
          <Button href="mailto:hello.insanz@gmail.com" variant="ghost">Email Me <Mail className="h-4 w-4" /></Button>
        </div>
        <div className="mt-10 flex flex-wrap gap-3 text-xs text-slate-500">
          {['Remote from Indonesia', 'Global product teams', 'Complex workflow specialist'].map((item) => (
            <span key={item} className="rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-2">{item}</span>
          ))}
        </div>
      </motion.div>
      <CommandCenter />
    </section>
  )
}

function Metrics() {
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8">
      <div className="grid gap-3 rounded-[2rem] border border-white/[0.08] bg-white/[0.03] p-3 shadow-2xl shadow-black/20 sm:grid-cols-2 lg:grid-cols-5">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.value}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: index * 0.04, duration: 0.55 }}
            className="rounded-[1.45rem] border border-white/[0.06] bg-[#0B111A]/78 p-5"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-indigo-300/80">{metric.accent}</p>
            <p className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white lg:text-xl xl:text-2xl">{metric.value}</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">{metric.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function ProjectVisual({ id, featured }) {
  if (id === 'saphyte') return <SaphyteVisual featured={featured} />
  if (id === 'tictag') return <TictagVisual featured={featured} />
  if (id === 'game-store') return <GameStoreVisual />
  if (id === 'otp') return <OtpVisual />
  return <PixelRoundVisual />
}

function VisualShell({ children, featured, className = '' }) {
  return (
    <div className={cn('relative mb-6 overflow-hidden rounded-[1.55rem] border border-white/[0.08] bg-[#07101B]', featured ? 'h-72' : 'h-52', className)}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(114,112,255,0.28),transparent_18rem),radial-gradient(circle_at_80%_90%,rgba(56,189,248,0.10),transparent_16rem)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:28px_28px] opacity-25" />
      <div className="relative h-full p-4">{children}</div>
    </div>
  )
}

function SaphyteVisual({ featured }) {
  return (
    <VisualShell featured={featured}>
      <div className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-black/20 p-4 backdrop-blur-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="h-2 w-24 rounded-full bg-white/20" />
            <div className="mt-2 h-2 w-36 rounded-full bg-white/10" />
          </div>
          <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-200">KYC</span>
        </div>
        <div className="grid flex-1 gap-3 sm:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-2">
            {['Client submitted', 'Document review', 'Risk check', 'Approval'].map((item, index) => (
              <div key={item} className="flex items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.04] px-3 py-2">
                <span className={cn('h-2 w-2 rounded-full', index < 2 ? 'bg-emerald-300' : 'bg-indigo-300')} />
                <span className="text-[11px] text-slate-300">{item}</span>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-3">
            <div className="mb-3 flex items-center gap-2">
              <div className="h-7 w-7 rounded-xl bg-indigo-400/20" />
              <div className="h-2 w-24 rounded-full bg-white/14" />
            </div>
            <div className="space-y-2">
              {[78, 56, 88, 42].map((width) => (
                <div key={width} className="h-2 rounded-full bg-white/10" style={{ width: `${width}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </VisualShell>
  )
}

function TictagVisual({ featured }) {
  return (
    <VisualShell featured={featured}>
      <div className="grid h-full gap-3 sm:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-4">
          <div className="mb-4 flex items-center justify-between">
            <div className="h-2 w-24 rounded-full bg-white/20" />
            <Filter className="h-4 w-4 text-slate-500" />
          </div>
          <div className="flex h-28 items-end gap-2">
            {[55, 74, 48, 84, 42, 68, 38].map((height) => (
              <div key={height} className="flex-1 rounded-t-xl bg-indigo-300/30" style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="h-12 rounded-2xl bg-white/[0.04]" />
            <div className="h-12 rounded-2xl bg-white/[0.04]" />
          </div>
        </div>
        <div className="rounded-3xl border border-sky-300/10 bg-sky-400/[0.045] p-4">
          <div className="mb-3 flex items-center gap-2">
            <Bot className="h-4 w-4 text-sky-200" />
            <span className="text-xs font-semibold text-white">AI Insight</span>
          </div>
          <p className="text-sm leading-6 text-slate-300">Anomaly detected in revenue trend. Compare campaign timing and repeat visits.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Evidence', 'Trend', 'Action'].map((item) => (
              <span key={item} className="rounded-full bg-white/[0.06] px-3 py-1 text-[10px] text-slate-400">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </VisualShell>
  )
}

function GameStoreVisual() {
  return (
    <VisualShell>
      <div className="grid h-full grid-cols-3 gap-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="rounded-3xl border border-white/[0.08] bg-white/[0.04] p-3">
            <div className="h-20 rounded-2xl bg-indigo-300/20" />
            <div className="mt-3 h-2 w-3/4 rounded-full bg-white/18" />
            <div className="mt-2 h-2 w-1/2 rounded-full bg-white/10" />
          </div>
        ))}
      </div>
    </VisualShell>
  )
}

function OtpVisual() {
  return (
    <VisualShell>
      <div className="flex h-full items-end justify-center gap-4">
        {[0, 1, 2].map((item) => (
          <div key={item} className={cn('w-24 rounded-[1.6rem] border border-white/[0.1] bg-white/[0.04] p-2', item === 1 ? 'h-40' : 'h-32 opacity-70')}>
            <div className="h-full rounded-[1.1rem] bg-[#070A0F]/70 p-3">
              <div className="mx-auto mb-4 h-1 w-8 rounded-full bg-white/20" />
              <div className="h-8 rounded-xl bg-indigo-400/20" />
              <div className="mt-3 space-y-2">
                <div className="h-2 rounded-full bg-white/14" />
                <div className="h-2 w-2/3 rounded-full bg-white/10" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualShell>
  )
}

function PixelRoundVisual() {
  return (
    <VisualShell>
      <div className="mx-auto flex h-full max-w-md items-center justify-center">
        <div className="w-full rounded-3xl border border-white/[0.08] bg-white/[0.045] p-4">
          <div className="mb-4 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-400/20 text-indigo-200">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Pixel Round</p>
              <p className="text-xs text-slate-500">Fix decimal values</p>
            </div>
          </div>
          <div className="space-y-2">
            {['Width 320.46 → 320', 'Height 48.92 → 49', 'Radius 11.7 → 12'].map((item) => (
              <div key={item} className="flex items-center justify-between rounded-2xl bg-[#070A0F]/60 px-3 py-2 text-xs text-slate-300">
                {item}<Check className="h-3.5 w-3.5 text-emerald-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </VisualShell>
  )
}

function Work() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-36">
      <SectionHeader
        eyebrow="Selected Work"
        title="Work where clarity changed the experience."
        description="A curated set of product design projects across enterprise workflows, fintech, authentication, gaming commerce, AI analytics, and design tooling."
      />
      <div className="grid gap-5 lg:grid-cols-6">
        {projects.map((project, index) => {
          const isInternalCaseStudy = project.url.startsWith('#/')
          const openProject = () => {
            if (isInternalCaseStudy) {
              window.location.hash = project.url
            } else {
              window.open(project.url, '_blank', 'noreferrer')
            }
          }

          return (
          <motion.article
            key={project.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.58, delay: index * 0.035, ease: [0.16, 1, 0.3, 1] }}
            onClick={openProject}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                openProject()
              }
            }}
            className={cn('glass card-glow group cursor-pointer rounded-[2rem] p-5 transition duration-300 hover:-translate-y-1', project.featured ? 'lg:col-span-3' : 'lg:col-span-2')}
          >
            <ProjectVisual id={project.id} featured={project.featured} />
            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-medium text-indigo-200/90">{project.subtitle}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">{project.title}</h3>
              </div>
              <span className="w-fit rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
                {project.impact}
              </span>
            </div>
            <p className="text-sm leading-6 text-slate-400">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs text-slate-400">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-xs text-slate-600">{project.status}</p>
              <a
                href={project.url}
                target={project.url.startsWith('http') ? '_blank' : undefined}
                rel={project.url.startsWith('http') ? 'noreferrer' : undefined}
                onClick={(event) => {
                  if (isInternalCaseStudy) {
                    event.preventDefault()
                    window.location.hash = project.url
                  }
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-indigo-200"
              >
                View case study <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.article>
          )
        })}
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
      <SectionHeader eyebrow="Process" title="From ambiguity to usable systems." description="A product operating framework for turning complex workflows into clear, testable, and scalable experiences." />
      <div className="relative grid gap-4 lg:grid-cols-5">
        <div className="absolute left-0 right-0 top-14 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />
        {processSteps.map((step, index) => {
          const Icon = step.icon
          return (
            <motion.div
              key={step.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              className="glass relative rounded-[1.75rem] p-5"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white text-slate-950 shadow-[0_0_32px_rgba(255,255,255,0.13)]">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-600">0{index + 1}</p>
              <h3 className="text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{step.description}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

function Systems() {
  return (
    <section id="systems" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
      <SectionHeader
        eyebrow="Design Systems"
        title="Designing systems that teams can actually ship."
        description="I work beyond static screens. I think in components, tokens, reusable patterns, handoff quality, and scalable UI logic — especially for SaaS, dashboards, admin tools, and multi-brand products."
      />
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass rounded-[2rem] p-5">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[#07101B] p-5">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-indigo-400/15 blur-3xl" />
            <div className="relative">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Token Panel</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">Clarity DS</h3>
                </div>
                <span className="rounded-full border border-indigo-300/20 bg-indigo-400/10 px-3 py-1 text-xs font-semibold text-indigo-200">v2</span>
              </div>
              <div className="grid gap-3">
                {[
                  ['Primary', '#7270FF', 'bg-[#7270FF]'],
                  ['Surface', '#111827', 'bg-[#111827]'],
                  ['Radius', '24px', 'bg-white/10'],
                  ['Spacing', '8px scale', 'bg-white/10'],
                  ['Typography', 'Inter / Geist', 'bg-white/10'],
                ].map(([label, value, swatch]) => (
                  <div key={label} className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
                    <div className="flex items-center gap-3">
                      <span className={cn('h-4 w-4 rounded-full border border-white/10', swatch)} />
                      <span className="text-sm text-slate-400">{label}</span>
                    </div>
                    <span className="text-sm font-semibold text-white">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2">
          {systemCards.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.div key={card.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="glass card-glow rounded-[2rem] p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{card.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function AISection() {
  return (
    <section id="ai" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
      <SectionHeader
        eyebrow="AI Product Design"
        title="Designing AI experiences with context, trust, and evidence."
        description="I believe AI product design is not just about chat interfaces. The best AI experiences understand context, show evidence, explain uncertainty, and help users make better decisions without losing control."
      />
      <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass rounded-[2rem] p-5">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[#07101B] p-5">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-400/10 blur-3xl" />
            <div className="relative">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-200">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Insight Agent</p>
                  <p className="text-xs text-slate-500">Connected to current dashboard filters</p>
                </div>
              </div>
              <div className="rounded-2xl bg-white/[0.045] p-4 text-sm leading-6 text-slate-300">
                Revenue is down 12% in the West region. The drop is mostly concentrated in two stores and appears after the weekend campaign ended.
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {['Source: Sales chart', 'Filter: Last 7 days', 'Confidence: Medium'].map((chip) => (
                  <span key={chip} className="rounded-2xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs text-slate-400">
                    {chip}
                  </span>
                ))}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950">Review evidence</button>
                <button className="rounded-2xl border border-white/[0.08] px-4 py-3 text-sm font-semibold text-white">Create action plan</button>
              </div>
            </div>
          </div>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {aiCards.map((card, index) => (
            <motion.div key={card.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="glass card-glow rounded-[1.75rem] p-5">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-200">
                <CircleDot className="h-4 w-4" />
              </div>
              <h3 className="text-lg font-semibold text-white">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Writing() {
  return (
    <section id="writing" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
      <SectionHeader
        eyebrow="Writing"
        title="Notes on product design, systems, and UX thinking."
        description="I write about product design, research, systems, problem-solving, and the practical decisions behind better user experiences."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {articles.map(([title, tag, excerpt], index) => (
          <motion.a
            key={title}
            href="https://insandesign.framer.website/articles"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: index * 0.035 }}
            className="glass group rounded-[1.75rem] p-5 transition duration-300 hover:-translate-y-1"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.05] text-slate-300">
              <FileText className="h-4 w-4" />
            </div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300/90">{tag}</p>
            <h3 className="text-base font-semibold leading-6 text-white">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-500">{excerpt}</p>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-400 group-hover:text-white">
              Read article <ExternalLink className="h-3.5 w-3.5" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-indigo-300/90">About</p>
          <h2 className="text-balance text-4xl font-semibold tracking-[-0.055em] text-slate-50 md:text-6xl">
            Product designer from Indonesia, designing for global product teams.
          </h2>
          <p className="mt-6 text-base leading-8 text-slate-400 md:text-lg">
            I’m a Product Designer with 6+ years of experience designing across SaaS, fintech, CRM, gaming, education, AI, and design tooling. I enjoy working on complex products where clarity matters — dashboards, admin portals, verification flows, data-heavy tools, and scalable design systems.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-400 md:text-lg">
            My work sits between product strategy, UX systems, visual craft, and implementation thinking. I care about making products easier to understand, faster to use, and more practical for teams to build.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#/about" variant="secondary">More about me <ArrowRight className="h-4 w-4" /></Button>
            <Button href="mailto:hello.insanz@gmail.com" variant="ghost">Email me <Mail className="h-4 w-4" /></Button>
          </div>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass rounded-[2rem] p-5">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[#07101B] p-6">
            <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-indigo-400/15 blur-3xl" />
            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-3xl bg-white text-xl font-black text-slate-950">IP</div>
                <div>
                  <h3 className="text-2xl font-semibold text-white">Insan Pratama</h3>
                  <p className="text-sm text-slate-500">Product Designer</p>
                </div>
              </div>
              <div className="grid gap-3">
                {[
                  ['Location', 'Indonesia'],
                  ['Work mode', 'Remote / Global teams'],
                  ['Focus', 'Complex SaaS, fintech, AI, design systems'],
                  ['Strength', 'Clarity, systems thinking, polished UI'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
                    <span className="text-sm text-slate-500">{label}</span>
                    <span className="text-right text-sm font-medium text-slate-100">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-8 md:pb-14 md:pt-32">
      <div className="glass relative overflow-hidden rounded-[2.4rem] p-8 text-center md:p-16">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-indigo-200">Contact</p>
          <h2 className="text-balance text-4xl font-semibold tracking-[-0.06em] text-white md:text-6xl">
            Have a complex product that needs clarity?
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            I’m open to product design opportunities where I can help teams simplify complex workflows, improve product usability, and craft polished digital experiences.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="mailto:hello.insanz@gmail.com">Email Me <Mail className="h-4 w-4" /></Button>
            <Button href={RESUME_URL} variant="secondary">Resume <Download className="h-4 w-4" /></Button>
            <Button href="https://www.linkedin.com/in/insannurjaman/" variant="ghost">LinkedIn <ArrowUpRight className="h-4 w-4" /></Button>
          </div>
        </div>
      </div>
      <footer className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-sm text-slate-500 md:flex-row">
        <p>© 2026 Insan Pratama. Product Designer.</p>
        <div className="flex flex-wrap justify-center gap-5">
          <a href="#work" className="hover:text-white">Work</a>
          <a href="#writing" className="hover:text-white">Articles</a>
          <a href={RESUME_URL} target="_blank" rel="noreferrer" className="hover:text-white">Resume</a>
          <a href="mailto:hello.insanz@gmail.com" className="hover:text-white">Email</a>
          <a href="https://github.com/hello-insanz" className="hover:text-white">GitHub</a>
        </div>
      </footer>
    </section>
  )
}



const saphyteHighlights = [
  ['Timeline', '3 days'],
  ['Platform', 'Saphyte CRM — client portal and admin back office'],
  ['Role', 'Product Designer: audit, benchmarking, user flows, wireframes, prototype, UI design'],
  ['Methods', 'Heuristic analysis, competitive benchmarking, affinity mapping, personas, site maps, user flows'],
]


const saphyteCaseNav = [
  ['Overview', 'case-overview'],
  ['Problem', 'case-problem'],
  ['Research', 'case-research'],
  ['Direction', 'case-direction'],
  ['Client Portal', 'case-client'],
  ['Admin', 'case-admin'],
  ['System', 'case-system'],
]

const saphyteProblems = [
  {
    title: 'Fragmented KYC journey',
    description:
      'Clients could not easily understand the relationship between the global KYC status and the specific documents that needed action.',
  },
  {
    title: 'Weak rejection feedback',
    description:
      'Rejected documents did not give enough reason, guidance, or recovery path, creating uncertainty and likely support dependency.',
  },
  {
    title: 'Poor multi-file handling',
    description:
      'Document categories could contain multiple files, but the current UI did not make per-file status, versioning, and actions easy to scan.',
  },
  {
    title: 'Admin review friction',
    description:
      'Back-office reviewers lacked triage, contextual visibility, and fast decision surfaces for approving, rejecting, or escalating documents.',
  },
]

const saphyteGoals = [
  'Give clients a clear understanding of their verification status and next action.',
  'Separate required and optional documents so users can prioritize correctly.',
  'Support multi-file upload, per-file feedback, re-upload, replace, delete, and view actions.',
  'Help admins review documents faster without losing compliance context.',
  'Reduce support friction by surfacing the right guidance inside the workflow.',
]

const saphyteResearchMethods = [
  ['Heuristic analysis', 'Evaluated the existing KYC experience using Nielsen’s usability heuristics to locate status, feedback, and navigation issues.'],
  ['Competitive benchmarking', 'Compared KYC patterns from Binance and Wise across required documents, status transparency, error handling, upload ease, admin visibility, and help support.'],
  ['Affinity mapping', 'Clustered observations into themes: clarity, actionable errors, efficiency, document management, and inline help.'],
  ['Personas & flow mapping', 'Defined client-side and admin-side needs, then mapped flows for submission, review, rejection, approval, and SumSub verification.'],
]

const saphyteInsights = [
  ['Clarity & transparency', 'Required and optional documents need strong visual separation, and global KYC status must explain why it changed.'],
  ['Actionable error handling', 'Rejected documents should show exact reasons, recommended fixes, and step-by-step recovery.'],
  ['Efficiency & navigation', 'Admins need quick actions, filters, and less modal/scrolling dependency to make confident review decisions.'],
  ['Document management', 'Per-file statuses, version history, and grouped document categories are essential for trust and traceability.'],
  ['Inline help', 'Upload tips, rules, examples, and FAQs should appear near the fields where users make mistakes.'],
]

const saphyteClientScreens = [
  ['My Profile — Pending', 'Shows the current pending state, highlights the missing Proof of Identity issue, and gives users clear next steps.'],
  ['My Profile — Rejected', 'Explains why verification failed, identifies the specific document category, labels required documents, and exposes recovery CTAs.'],
  ['My Profile — Approved', 'Confirms successful verification with a clean state that builds confidence without distracting users.'],
  ['Required Docs — Pending', 'Groups manual upload and SumSub options, exposes progress visibility, and shows real-time status per file.'],
  ['Required Docs — Rejected', 'Adds granular rejection reasons, file actions, visual examples, and progress indicators for a clearer recovery path.'],
  ['Required Docs — Approved', 'Uses badges, summary breakdowns, and document rules so users understand what was accepted and what can still be viewed.'],
]

const saphyteAdminScreens = [
  ['KYC Management', 'A scannable table of clients with KYC status, required-document completion, verification method, and row-level review actions.'],
  ['Document Verification Details', 'A full reviewer workspace with applicant context, document progress, metadata, required vs optional sections, and version history.'],
  ['Reject Document Confirmation', 'A decision dialog with document preview, predefined rejection reasons, optional comments, and user-facing warning copy.'],
  ['Approve Confirmation Dialog', 'A safer confirmation flow that prevents accidental approvals and reinforces accountability in compliance-sensitive decisions.'],
  ['Rejected Global Status', 'Shows how individual document issues affect the overall KYC state and what needs to happen next.'],
  ['SumSub Result Details — Approved', 'A read-only third-party verification state with trusted badge, applicant metadata, risk score, and document download/view actions.'],
]

const saphyteSolutionPillars = [
  {
    title: 'Status as navigation',
    description:
      'The KYC status becomes a guide that explains what happened, which document caused it, and what the user should do next.',
  },
  {
    title: 'Per-file accountability',
    description:
      'Each uploaded file has its own status, reason, action, and history so users and admins do not lose context inside document groups.',
  },
  {
    title: 'Review-first admin surfaces',
    description:
      'The back office prioritizes applicant context, required documents, validation metadata, decision actions, and auditability.',
  },
  {
    title: 'Guided recovery',
    description:
      'Rejections become actionable: clear reason, recommended fix, example guidance, and direct re-upload path.',
  },
]

const saphyteFlows = [
  ['Client checks KYC status', 'The profile shows pending, rejected, or approved states and translates that status into the next best action.'],
  ['Client submits or re-uploads documents', 'The document page separates required and optional documents, explains upload rules, and supports multiple files per category.'],
  ['Admin triages KYC queue', 'The KYC management table helps reviewers scan status, completion progress, manual vs SumSub verification, and priority.'],
  ['Admin reviews document details', 'The reviewer gets applicant context, document metadata, version history, preview/download actions, and clear approve/reject controls.'],
  ['Decision updates user state', 'Approval, rejection, or SumSub read-only results are reflected back to the client through explicit status and feedback patterns.'],
]

function CaseHeroMockup() {
  return (
    <div className="glass relative overflow-hidden rounded-[2rem] p-4 md:p-5">
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.55rem] border border-white/[0.08] bg-[#07101B] p-4">
        <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-200">Back Office</p>
            <h3 className="mt-1 text-xl font-semibold text-white">KYC Review Workspace</h3>
          </div>
          <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1.5 text-xs font-semibold text-amber-100">Under review</span>
        </div>
        <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            {['Identity submitted', 'Address document', 'Risk screening', 'Manual review'].map((item, index) => (
              <div key={item} className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3">
                <div className="flex items-center gap-3">
                  <span className={cn('h-2.5 w-2.5 rounded-full', index < 2 ? 'bg-emerald-300' : index === 2 ? 'bg-amber-300' : 'bg-indigo-300')} />
                  <span className="text-sm text-slate-300">{item}</span>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-600" />
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-4">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Reviewer summary</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">Submitted documents are mostly complete. Address verification requires manual confirmation before approval.</p>
              </div>
              <ShieldCheck className="h-5 w-5 text-indigo-200" />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {['Approve', 'Request changes', 'Escalate'].map((action) => (
                <button key={action} className="rounded-2xl border border-white/[0.08] bg-[#070A0F]/70 px-3 py-3 text-xs font-semibold text-slate-200 transition hover:border-indigo-300/30 hover:bg-indigo-400/10">
                  {action}
                </button>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              {[72, 54, 88].map((width) => (
                <div key={width} className="h-2 rounded-full bg-white/10" style={{ width: `${width}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CaseStudyBadge({ children }) {
  return <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-300">{children}</span>
}


function CaseStudyNav() {
  const [activeId, setActiveId] = useState(saphyteCaseNav[0][1])

  useEffect(() => {
    const sections = saphyteCaseNav
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleEntry?.target?.id) {
          setActiveId(visibleEntry.target.id)
        }
      },
      {
        rootMargin: '-28% 0px -58% 0px',
        threshold: [0, 0.18, 0.32, 0.55],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleJump = (id) => {
    const section = document.getElementById(id)
    if (!section) return
    const offset = 132
    const top = section.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
    setActiveId(id)
  }

  return (
    <div className="sticky top-[5.75rem] z-40 mx-auto hidden max-w-6xl px-5 lg:block md:px-8">
      <div className="mx-auto flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-white/[0.09] bg-[#070A0F]/82 p-1.5 shadow-[0_18px_56px_rgba(0,0,0,0.34)] backdrop-blur-2xl">
        <span className="mr-1 inline-flex h-8 shrink-0 items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-300" />
          Map
        </span>
        {saphyteCaseNav.map(([label, id]) => {
          const isActive = activeId === id
          return (
            <button
              key={label}
              type="button"
              onClick={() => handleJump(id)}
              aria-current={isActive ? 'true' : undefined}
              className={cn(
                'h-8 shrink-0 rounded-xl px-3 text-[11px] font-semibold tracking-[-0.01em] transition focus:outline-none focus:ring-2 focus:ring-indigo-300/40',
                isActive
                  ? 'border border-indigo-300/25 bg-indigo-300/12 text-white shadow-[0_0_22px_rgba(114,112,255,0.16)]'
                  : 'border border-transparent text-slate-500 hover:border-white/[0.08] hover:bg-white/[0.055] hover:text-slate-200',
              )}
            >
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function InsightCard({ title, description, icon: Icon = CircleDot }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="glass rounded-[1.75rem] p-5">
      <div className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-white text-slate-950">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-semibold tracking-[-0.03em] text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
    </motion.div>
  )
}


function CaseSection({ id, eyebrow, title, description, children, align = 'center', className = '' }) {
  return (
    <section id={id} className={cn('scroll-mt-32 mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24', className)}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} align={align} />
      {children}
    </section>
  )
}

function CaseListCard({ index, title, description }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} transition={{ delay: index * 0.035 }} className="rounded-[1.5rem] border border-white/[0.08] bg-white/[0.035] p-5">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-sm font-bold text-slate-950">{String(index + 1).padStart(2, '0')}</div>
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
    </motion.div>
  )
}

function SaphyteScreenCard({ title, description, index, type = 'client' }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} transition={{ delay: index * 0.025 }} className="group overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-white/[0.035] p-4 transition hover:border-indigo-300/20 hover:bg-white/[0.055]">
      <div className="mb-4 rounded-[1.25rem] border border-white/[0.08] bg-[#07101B] p-3">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400/70" />
            <span className="h-2 w-2 rounded-full bg-amber-300/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-300/70" />
          </div>
          <span className="rounded-full bg-indigo-400/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-200">{type}</span>
        </div>
        <div className="space-y-2">
          <div className="h-2.5 w-2/3 rounded-full bg-white/15" />
          <div className="h-2 w-4/5 rounded-full bg-white/10" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="h-10 rounded-xl bg-indigo-400/15" />
            <div className="h-10 rounded-xl bg-white/[0.06]" />
            <div className="h-10 rounded-xl bg-emerald-400/10" />
          </div>
          <div className="mt-2 space-y-1.5 rounded-xl border border-white/[0.06] bg-white/[0.035] p-2">
            <div className="flex items-center justify-between"><span className="h-2 w-1/3 rounded-full bg-white/10" /><span className="h-2 w-10 rounded-full bg-emerald-300/30" /></div>
            <div className="flex items-center justify-between"><span className="h-2 w-1/2 rounded-full bg-white/10" /><span className="h-2 w-10 rounded-full bg-amber-300/30" /></div>
          </div>
        </div>
      </div>
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
    </motion.div>
  )
}

function SaphyteHeroVisual() {
  return (
    <motion.div initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.08 }} className="glass relative overflow-hidden rounded-[2rem] p-4 md:p-5">
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.55rem] border border-white/[0.08] bg-[#07101B] p-4">
        <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-200">Saphyte CRM</p>
            <h3 className="mt-1 text-xl font-semibold text-white">KYC Verification Workspace</h3>
          </div>
          <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1.5 text-xs font-semibold text-amber-100">Under review</span>
        </div>
        <div className="grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="space-y-3">
            {['Proof of Identity', 'Proof of Address', 'Optional document', 'SumSub result'].map((item, index) => (
              <div key={item} className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3">
                <div className="flex items-center gap-3">
                  <span className={cn('h-2.5 w-2.5 rounded-full', index === 0 ? 'bg-emerald-300' : index === 1 ? 'bg-amber-300' : index === 2 ? 'bg-slate-500' : 'bg-indigo-300')} />
                  <span className="text-sm text-slate-300">{item}</span>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-600" />
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-4">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Reviewer decision</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">Address document is readable, but the uploaded bill is older than the accepted validity rule.</p>
              </div>
              <ShieldCheck className="h-5 w-5 text-indigo-200" />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {['Approve', 'Reject', 'Request fix'].map((action, index) => (
                <button key={action} className={cn('rounded-2xl border px-3 py-3 text-xs font-semibold transition', index === 0 ? 'border-emerald-300/20 bg-emerald-400/10 text-emerald-100' : index === 1 ? 'border-red-300/20 bg-red-400/10 text-red-100' : 'border-white/[0.08] bg-[#070A0F]/70 text-slate-200')}>
                  {action}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#070A0F]/60 p-3">
              <p className="text-xs font-semibold text-white">Suggested rejection reason</p>
              <p className="mt-2 text-xs leading-5 text-slate-400">Document is expired or outside the accepted date range. Upload a recent utility bill or bank statement.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}


const tictagCaseNav = [
  ['Overview', 'tictag-overview'],
  ['Problem', 'tictag-problem'],
  ['Principles', 'tictag-principles'],
  ['Solution', 'tictag-solution'],
  ['Trust', 'tictag-trust'],
  ['Measure', 'tictag-metrics'],
]

const tictagHighlights = [
  ['Role', 'Product Designer — AI interaction model, dashboard UX, information architecture, visual UI, and storytelling.'],
  ['Product area', 'Retail analytics dashboard with an AI assistant layered into the existing workflow.'],
  ['User goal', 'Help operators move from “what happened?” to “what should I do next?” faster and with more confidence.'],
  ['Design focus', 'Context retention, evidence-backed answers, ranked actions, failure states, and measurable decision quality.'],
]

const tictagPrinciples = [
  ['Context is the product', 'The agent should inherit active filters, time ranges, segments, and dashboard state so answers remain grounded.'],
  ['Evidence before action', 'Every recommendation should expose supporting charts, records, or source chips before asking users to decide.'],
  ['Progressive depth', 'Start with a short answer, then let users expand into drivers, comparisons, and detailed evidence.'],
  ['User control', 'The interface should let users refine, inspect, approve, reject, or ask follow-up questions instead of blindly accepting AI output.'],
]

const tictagFlows = [
  ['Ask from context', 'Users ask a business question while staying inside the dashboard they are already reviewing.'],
  ['Read a ranked answer', 'The AI responds with a concise summary and prioritizes likely causes by confidence and business relevance.'],
  ['Inspect evidence', 'Source chips, linked charts, and active filters let users verify where the answer came from.'],
  ['Move to action', 'Recommended next steps turn analysis into operational follow-up without forcing users to leave the page.'],
]

const tictagTrustPatterns = [
  ['Source chips', 'Small evidence markers show which chart, segment, or metric supports the answer.'],
  ['Confidence language', 'The response uses careful wording when patterns are directional rather than definitive.'],
  ['No-data states', 'When data is missing, the assistant explains the gap instead of inventing an answer.'],
  ['Follow-up prompts', 'Suggested prompts help users continue analysis without needing to know the perfect question.'],
]

function TictagCaseStudyNav() {
  const [activeId, setActiveId] = useState(tictagCaseNav[0][1])

  useEffect(() => {
    const sections = tictagCaseNav
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleEntry?.target?.id) {
          setActiveId(visibleEntry.target.id)
        }
      },
      {
        rootMargin: '-28% 0px -58% 0px',
        threshold: [0, 0.18, 0.32, 0.55],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleJump = (id) => {
    const section = document.getElementById(id)
    if (!section) return
    const offset = 132
    const top = section.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
    setActiveId(id)
  }

  return (
    <div className="sticky top-[5.75rem] z-40 mx-auto hidden max-w-6xl px-5 lg:block md:px-8">
      <div className="mx-auto flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-white/[0.09] bg-[#070A0F]/82 p-1.5 shadow-[0_18px_56px_rgba(0,0,0,0.34)] backdrop-blur-2xl">
        <span className="mr-1 inline-flex h-8 shrink-0 items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-300" />
          Map
        </span>
        {tictagCaseNav.map(([label, id]) => {
          const isActive = activeId === id
          return (
            <button
              key={label}
              type="button"
              onClick={() => handleJump(id)}
              aria-current={isActive ? 'true' : undefined}
              className={cn(
                'h-8 shrink-0 rounded-xl px-3 text-[11px] font-semibold tracking-[-0.01em] transition focus:outline-none focus:ring-2 focus:ring-indigo-300/40',
                isActive
                  ? 'border border-indigo-300/25 bg-indigo-300/12 text-white shadow-[0_0_22px_rgba(114,112,255,0.16)]'
                  : 'border border-transparent text-slate-500 hover:border-white/[0.08] hover:bg-white/[0.055] hover:text-slate-200',
              )}
            >
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function TictagHeroVisual() {
  return (
    <motion.div initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.08 }} className="glass relative overflow-hidden rounded-[2rem] p-4 md:p-5">
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="relative grid gap-4 overflow-hidden rounded-[1.55rem] border border-white/[0.08] bg-[#07101B] p-4 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-200">Insight Agent</p>
              <h3 className="mt-1 text-xl font-semibold text-white">Retail Performance Dashboard</h3>
            </div>
            <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold text-emerald-100">Context synced</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[62, 84, 48].map((height, index) => (
              <div key={index} className="flex h-32 items-end rounded-2xl border border-white/[0.08] bg-white/[0.035] p-3">
                <div className="w-full rounded-xl bg-indigo-400/25" style={{ height: `${height}%` }} />
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-300"><Filter className="h-3.5 w-3.5" /> Active context</div>
            <div className="flex flex-wrap gap-2">
              {['Last 30 days', 'Jakarta stores', 'Beverage category', 'Revenue'].map((item) => (
                <span key={item} className="rounded-full bg-[#070A0F]/70 px-3 py-1 text-[11px] text-slate-400">{item}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-white/[0.08] bg-[#070A0F]/70 p-4">
          <div className="mb-4 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-400/15 text-indigo-200"><Bot className="h-5 w-5" /></div>
            <div>
              <p className="text-sm font-semibold text-white">AI Insight</p>
              <p className="text-xs text-slate-500">Revenue anomaly detected</p>
            </div>
          </div>
          <p className="text-sm leading-6 text-slate-300">Revenue dropped in three high-traffic stores. The strongest signal is lower conversion during lunch hours, not lower visits.</p>
          <div className="mt-4 space-y-2">
            {['Compare lunch conversion', 'Review top affected SKUs', 'Check promotion overlap'].map((action, index) => (
              <div key={action} className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3 text-xs text-slate-300">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[11px] font-bold text-slate-950">{index + 1}</span>
                {action}
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Chart source', 'Store segment', 'Time range'].map((chip) => (
              <span key={chip} className="rounded-full border border-indigo-300/20 bg-indigo-300/10 px-3 py-1 text-[11px] font-semibold text-indigo-100">{chip}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}


function scrollToTictagSolution() {
  const section = document.getElementById('tictag-solution')
  if (!section) return
  const top = section.getBoundingClientRect().top + window.scrollY - 132
  window.scrollTo({ top, behavior: 'smooth' })
}

function TictagCaseStudyPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="noise relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(114,112,255,0.16),transparent_34rem)]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="relative z-10">
        <Navigation />

        <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
            <a href="#/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white">
              <ChevronRight className="h-4 w-4 rotate-180" /> Back to homepage
            </a>
            <div className="mb-5 flex flex-wrap gap-2">
              <CaseStudyBadge>AI Product Design</CaseStudyBadge>
              <CaseStudyBadge>Analytics Dashboard</CaseStudyBadge>
              <CaseStudyBadge>Decision Support</CaseStudyBadge>
            </div>
            <h1 className="text-balance text-5xl font-semibold tracking-[-0.075em] text-white md:text-7xl lg:text-8xl">
              Designing an AI insight agent for faster retail decisions.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400 md:text-xl md:leading-9">
              A product design concept for reducing time-to-insight by helping retail operators ask business questions, inspect evidence, and move from dashboard hunting to confident action.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={scrollToTictagSolution} variant="secondary">View solution <ArrowRight className="h-4 w-4" /></Button>
              <Button href="mailto:hello.insanz@gmail.com">Discuss this case <Mail className="h-4 w-4" /></Button>
            </div>
          </motion.div>
          <TictagHeroVisual />
        </section>

        <TictagCaseStudyNav />

        <section id="tictag-overview" className="scroll-mt-32 mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {tictagHighlights.map(([label, value], index) => (
              <motion.div key={label} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="glass rounded-[1.75rem] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-indigo-300/80">{label}</p>
                <p className="mt-3 text-sm leading-6 text-slate-300">{value}</p>
              </motion.div>
            ))}
          </div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-5 grid gap-5 rounded-[2rem] border border-white/[0.08] bg-white/[0.035] p-5 md:grid-cols-[0.85fr_1.15fr] md:p-7">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-300/90">Executive summary</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] text-white md:text-5xl">An AI assistant designed to keep decisions grounded in dashboard evidence.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ['User problem', 'Operators need quick answers, but dense dashboards force them to hunt through charts and compare segments manually.'],
                ['Design challenge', 'Make AI feel useful without turning the product into an ungrounded chatbot.'],
                ['Design response', 'A side drawer that preserves dashboard context, shows evidence, and converts answers into ranked actions.'],
                ['Portfolio proof', 'The case shows AI UX strategy, explainability, dashboard interaction, and decision-support design.'],
              ].map(([title, description]) => (
                <div key={title} className="rounded-2xl border border-white/[0.08] bg-[#070A0F]/55 p-4">
                  <h3 className="text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <CaseSection
          id="tictag-problem"
          eyebrow="Problem"
          title="The user was not short on data. They were short on confident decisions."
          description="Retail operators often have access to many dashboards, but the work of interpreting what changed, why it changed, and what to do next still requires time, analytical confidence, and constant context switching."
        >
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ['Chart hunting', 'Users move between charts, filters, and tables to answer one operational question.'],
              ['Weak confidence', 'AI answers without supporting evidence create trust issues for business-critical decisions.'],
              ['Lost context', 'A standalone chat experience can ignore the active dashboard, filter state, or user role.'],
            ].map(([title, description], index) => (
              <InsightCard key={title} title={title} description={description} icon={index === 0 ? Gauge : index === 1 ? ShieldCheck : Filter} />
            ))}
          </div>
        </CaseSection>

        <CaseSection
          id="tictag-principles"
          eyebrow="Design principles"
          title="Four principles shaped the AI interaction model."
          description="The goal was not to make AI feel magical. The goal was to make it useful, accountable, and easy to verify inside an analytics workflow."
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {tictagPrinciples.map(([title, description], index) => (
              <CaseListCard key={title} index={index} title={title} description={description} />
            ))}
          </div>
        </CaseSection>

        <CaseSection
          id="tictag-solution"
          eyebrow="Solution"
          title="A side drawer keeps the user in context while AI does the analytical heavy lifting."
          description="The side drawer was chosen over a modal or standalone page because it lets users keep the dashboard visible while reading the answer and checking evidence."
        >
          <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <TictagHeroVisual />
            <div className="grid gap-4">
              {tictagFlows.map(([title, description], index) => (
                <CaseListCard key={title} index={index} title={title} description={description} />
              ))}
            </div>
          </div>
        </CaseSection>

        <CaseSection
          id="tictag-trust"
          eyebrow="Trust model"
          title="The interface makes the answer inspectable before it becomes actionable."
          description="For AI inside analytics, trust depends on whether users can understand the basis of an answer, inspect source evidence, and recover when the system cannot answer safely."
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {tictagTrustPatterns.map(([title, description], index) => (
              <CaseListCard key={title} index={index} title={title} description={description} />
            ))}
          </div>
        </CaseSection>

        <CaseSection
          id="tictag-metrics"
          eyebrow="Measurement"
          title="Success should be measured by speed, trust, and decision quality."
          description="Because this is a decision-support experience, the most important metrics are not only engagement. The design should prove that users can reach better answers faster and with higher confidence."
        >
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ['Time to insight', 'Can users get a useful, evidence-backed answer in under 60 seconds?'],
              ['Evidence usage', 'Do users inspect source chips, linked charts, or supporting records before acting?'],
              ['Decision confidence', 'Do users rate answers as trustworthy, clear, and actionable after reviewing evidence?'],
            ].map(([title, description], index) => (
              <InsightCard key={title} title={title} description={description} icon={index === 0 ? Zap : index === 1 ? FileText : Check} />
            ))}
          </div>
        </CaseSection>

        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-white/[0.06] to-indigo-500/10 p-7 md:p-10">
            <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-300/90">Reflection</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] text-white md:text-5xl">The strongest AI UX is not the chat box. It is the context around it.</h2>
              </div>
              <div>
                <p className="text-base leading-8 text-slate-400">This case study shows how I think about AI features as product systems: context, evidence, user control, latency, limitations, and measurable decision outcomes. The visual interface is only one layer; the real design work is deciding what the AI should know, show, explain, and allow users to verify.</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button href="#/">Back home <ArrowRight className="h-4 w-4" /></Button>
                  <Button href="mailto:hello.insanz@gmail.com" variant="secondary">Contact Insan <Mail className="h-4 w-4" /></Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </div>
    </main>
  )
}

function SaphyteCaseStudyPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="noise relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(114,112,255,0.16),transparent_34rem)]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="relative z-10">
        <Navigation />

        <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
            <a href="#/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white">
              <ChevronRight className="h-4 w-4 rotate-180" /> Back to homepage
            </a>
            <div className="mb-5 flex flex-wrap gap-2">
              <CaseStudyBadge>Product Design Challenge</CaseStudyBadge>
              <CaseStudyBadge>KYC Verification</CaseStudyBadge>
              <CaseStudyBadge>CRM · Back Office</CaseStudyBadge>
            </div>
            <h1 className="text-balance text-5xl font-semibold tracking-[-0.075em] text-white md:text-7xl lg:text-8xl">
              Redesigning the KYC verification process for Saphyte CRM.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400 md:text-xl md:leading-9">
              A complete UX redesign for a high-risk verification workflow, improving how clients understand required actions and how admins review, approve, reject, and trace submitted documents.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={SAPHYTE_MEDIUM_URL} variant="secondary">Read Medium <ExternalLink className="h-4 w-4" /></Button>
              <Button href={SAPHYTE_CLIENT_PROTO_URL}>Client prototype <ArrowUpRight className="h-4 w-4" /></Button>
              <Button href={SAPHYTE_ADMIN_PROTO_URL} variant="ghost">Admin prototype <ArrowUpRight className="h-4 w-4" /></Button>
            </div>
          </motion.div>
          <SaphyteHeroVisual />
        </section>

        <CaseStudyNav />

        <section id="case-overview" className="scroll-mt-32 mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-20">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {saphyteHighlights.map(([label, value], index) => (
              <motion.div key={label} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="glass rounded-[1.75rem] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-indigo-300/80">{label}</p>
                <p className="mt-3 text-sm leading-6 text-slate-300">{value}</p>
              </motion.div>
            ))}
          </div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-5 grid gap-5 rounded-[2rem] border border-white/[0.08] bg-white/[0.035] p-5 md:grid-cols-[0.85fr_1.15fr] md:p-7">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-300/90">Executive summary</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] text-white md:text-5xl">A KYC flow redesigned around status clarity, recovery, and reviewer confidence.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ['User problem', 'Clients lacked clear links between global KYC status, specific document issues, and the next action.'],
                ['Business risk', 'Ambiguous document states can increase support load, slow verification, and weaken compliance confidence.'],
                ['Design response', 'I redesigned the experience around required vs optional documents, per-file states, rejection reasons, and safer admin decisions.'],
                ['Portfolio proof', 'The work demonstrates enterprise UX, compliance-sensitive design, admin tooling, and scalable design-system thinking.'],
              ].map(([title, description]) => (
                <div key={title} className="rounded-2xl border border-white/[0.08] bg-[#070A0F]/55 p-4">
                  <h3 className="text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <CaseSection
          id="case-context"
          eyebrow="Context"
          title="KYC is not just a form. It is a trust-critical decision system."
          description="The original experience created friction across both sides of the workflow: clients needed clearer guidance to submit the right documents, while admins needed better visibility to review and make accountable decisions."
        >
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass rounded-[2rem] p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-300/90">Challenge</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-white md:text-5xl">The flow had to support manual review and third-party SumSub verification without making users feel lost.</h2>
              <p className="mt-5 text-base leading-8 text-slate-400">The redesign focused on procedural clarity: what is required, what is optional, what was rejected, why it was rejected, who needs to act, and how the system records that decision.</p>
            </motion.div>
            <div className="grid gap-4 md:grid-cols-2">
              {saphyteGoals.map((goal, index) => (
                <motion.div key={goal} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="rounded-[1.5rem] border border-white/[0.08] bg-white/[0.035] p-5">
                  <div className="mb-4 grid h-10 w-10 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-200"><Check className="h-5 w-5" /></div>
                  <p className="text-sm leading-6 text-slate-300">{goal}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </CaseSection>

        <CaseSection
          id="case-problem"
          eyebrow="Problem"
          title="The key issue was not visual noise. It was uncertainty."
          description="The current process made it harder for clients and admins to understand status, cause, next action, and ownership."
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {saphyteProblems.map((item, index) => (
              <InsightCard key={item.title} title={item.title} description={item.description} icon={ShieldCheck} />
            ))}
          </div>
        </CaseSection>

        <CaseSection
          id="case-research"
          eyebrow="Research & Diagnosis"
          title="I used audit, benchmarking, and synthesis to convert observations into design criteria."
          description="The case study combines heuristic evaluation, competitive comparison, affinity mapping, personas, flow mapping, and low-fidelity exploration before moving into final UI."
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {saphyteResearchMethods.map(([title, description], index) => (
              <CaseListCard key={title} index={index} title={title} description={description} />
            ))}
          </div>
        </CaseSection>

        <section id="case-direction" className="scroll-mt-32 mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-indigo-300/90">Synthesis</p>
              <h2 className="text-balance text-4xl font-semibold tracking-[-0.055em] text-white md:text-6xl">Five insights shaped the redesign direction.</h2>
              <p className="mt-6 text-base leading-8 text-slate-400 md:text-lg">The redesign does not only make KYC screens cleaner. It turns the verification flow into a more transparent, recoverable, and reviewable system.</p>
            </motion.div>
            <div className="grid gap-3">
              {saphyteInsights.map(([title, description], index) => (
                <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.035 }} className="rounded-[1.5rem] border border-white/[0.08] bg-white/[0.035] p-5">
                  <div className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-indigo-400/15 text-sm font-bold text-indigo-200">{index + 1}</span>
                    <div>
                      <h3 className="font-semibold text-white">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-400">{description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CaseSection
          id="case-principles"
          eyebrow="Solution Principles"
          title="Four principles made the experience easier to trust and operate."
          description="These principles translate research findings into reusable UX rules for both the client portal and admin back office."
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {saphyteSolutionPillars.map((item) => (
              <InsightCard key={item.title} title={item.title} description={item.description} icon={Layers3} />
            ))}
          </div>
        </CaseSection>

        <CaseSection
          id="case-architecture"
          eyebrow="Experience Architecture"
          title="The redesigned flow connects status, document evidence, reviewer action, and user recovery."
          description="Each step is designed around a clear question: what happened, who needs to act, and what is the safest next decision?"
        >
          <div className="glass overflow-hidden rounded-[2rem] p-5">
            <div className="rounded-[1.5rem] border border-white/[0.08] bg-[#07101B] p-4 md:p-6">
              <div className="grid gap-4 lg:grid-cols-5">
                {saphyteFlows.map(([title, description], index) => (
                  <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.035 }} className="relative rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
                    <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-white text-sm font-bold text-slate-950">{index + 1}</div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-xs leading-5 text-slate-400">{description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </CaseSection>

        <CaseSection
          id="case-client"
          eyebrow="Client Portal"
          title="The client experience became clearer, more actionable, and easier to recover from."
          description="The client-side redesign focuses on visibility of global KYC state, required vs optional documents, upload rules, per-file status, and rejection recovery."
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {saphyteClientScreens.map(([title, description], index) => (
              <SaphyteScreenCard key={title} title={title} description={description} index={index} type="client" />
            ))}
          </div>
        </CaseSection>

        <CaseSection
          id="case-admin"
          eyebrow="Admin Back Office"
          title="The admin experience became a review workspace, not just a table of documents."
          description="The back-office redesign prioritizes triage, applicant context, status scanability, document metadata, decision safety, and audit traceability."
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {saphyteAdminScreens.map(([title, description], index) => (
              <SaphyteScreenCard key={title} title={title} description={description} index={index} type="admin" />
            ))}
          </div>
        </CaseSection>

        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass overflow-hidden rounded-[2rem] p-5">
              <div className="rounded-[1.5rem] border border-white/[0.08] bg-[#07101B] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-indigo-200">Decision safety</p>
                    <h3 className="mt-1 text-xl font-semibold text-white">Reject document confirmation</h3>
                  </div>
                  <FileText className="h-5 w-5 text-slate-500" />
                </div>
                <div className="grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
                    <div className="h-40 rounded-xl bg-gradient-to-br from-indigo-400/20 to-sky-400/10" />
                    <p className="mt-3 text-xs text-slate-400">Document preview · Passport front page</p>
                  </div>
                  <div className="space-y-3">
                    {['Expired document', 'Name does not match profile', 'Unreadable / blurred image', 'Missing required information'].map((reason) => (
                      <div key={reason} className="rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-sm text-slate-300">{reason}</div>
                    ))}
                    <div className="rounded-2xl border border-red-300/20 bg-red-400/10 px-4 py-3 text-sm text-red-100">Reject & notify client</div>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-indigo-300/90">Interaction Detail</p>
              <h2 className="text-balance text-4xl font-semibold tracking-[-0.055em] text-white md:text-6xl">Critical actions need context before commitment.</h2>
              <p className="mt-6 text-base leading-8 text-slate-400 md:text-lg">Approval and rejection are compliance-sensitive decisions. The dialogs include document preview, predefined reasons, optional comments, clear warnings, and separated destructive actions to reduce mistakes and improve accountability.</p>
            </motion.div>
          </div>
        </section>

        <CaseSection
          id="case-system"
          eyebrow="Design System Impact"
          title="Reusable patterns make the KYC experience easier to scale."
          description="The redesign introduces consistent status badges, document rows, progress summaries, review panels, dialogs, upload guidance, and read-only third-party verification states."
        >
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              ['Status taxonomy', 'Pending, approved, rejected, missing, under review, and SumSub-verified states have consistent placement, labels, and visual treatment.'],
              ['Document components', 'Reusable document rows support status, category, file size, actions, version history, rejection reasons, and metadata.'],
              ['Decision patterns', 'Approve, reject, request changes, download, view, replace, and delete actions follow predictable hierarchy and safety rules.'],
            ].map(([title, description], index) => (
              <CaseListCard key={title} index={index} title={title} description={description} />
            ))}
          </div>
        </CaseSection>

        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="glass relative overflow-hidden rounded-[2.4rem] p-8 md:p-14">
            <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-indigo-200">Reflection</p>
                <h2 className="text-balance text-4xl font-semibold tracking-[-0.06em] text-white md:text-6xl">The challenge was procedural clarity, not just UI cleanup.</h2>
              </div>
              <div>
                <p className="text-lg leading-8 text-slate-400">This redesign focused on a high-risk workflow: identity verification, compliance, document evidence, and human decision-making. The most important product decision was to make status, reasons, actions, and ownership visible at the right moment.</p>
                <p className="mt-5 text-lg leading-8 text-slate-400">If developed further, I would validate the design with users who have experienced rejection states, test admin review speed, and explore smart file-quality checks before submission.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={SAPHYTE_CLIENT_PROTO_URL}>View client prototype <ArrowUpRight className="h-4 w-4" /></Button>
                  <Button href={SAPHYTE_ADMIN_PROTO_URL} variant="secondary">View admin prototype <ArrowUpRight className="h-4 w-4" /></Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-24 pt-16 md:px-8 md:pb-32 md:pt-24">
          <div className="glass relative overflow-hidden rounded-[2.4rem] p-8 text-center md:p-14">
            <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="relative mx-auto max-w-3xl">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-indigo-200">Next case study</p>
              <h2 className="text-balance text-4xl font-semibold tracking-[-0.06em] text-white md:text-6xl">
                Want to see more complex product work?
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-400">
                Explore the homepage for selected work across AI analytics, authentication, gaming commerce, design systems, and product tooling.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="#/">Back home <ArrowRight className="h-4 w-4" /></Button>
                <Button href="mailto:hello.insanz@gmail.com" variant="secondary">Contact Insan <Mail className="h-4 w-4" /></Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}


function AboutPage() {
  const strengths = [
    ['Complex workflow clarity', 'I specialize in product areas where users need to understand status, priority, risk, next action, and system feedback quickly.'],
    ['Enterprise product thinking', 'I design for admin tools, CRM modules, dashboards, verification flows, approvals, data tables, and multi-step operational processes.'],
    ['Systems and implementation mindset', 'I think in components, tokens, edge cases, reusable patterns, responsive behavior, and handoff details that help teams build consistently.'],
    ['AI product design', 'I approach AI features through context, evidence, trust, human control, and clear failure states instead of treating AI as only a chat interface.'],
  ]

  const experience = [
    ['Current focus', 'Designing CRM, KYC, ticketing, client portal, and back-office experiences for Saphyte / Loyica while working remotely from Indonesia.'],
    ['Product domains', 'SaaS, fintech, CRM, gaming commerce, education, trading platforms, creator lending, halal/food discovery, and AI-assisted analytics.'],
    ['Design craft', 'Product strategy, UX research, interaction design, high-fidelity UI, design systems, prototyping, Framer, motion, and practical handoff.'],
    ['Builder mindset', 'Created Pixel Round, a Figma plugin that helps designers fix decimal values and improve design precision before handoff.'],
  ]

  const toolkit = [
    'Figma', 'Design Systems', 'UX Research', 'High-fidelity UI', 'Prototyping', 'Framer', 'Tailwind thinking', 'Storybook collaboration', 'Dashboard UX', 'CRM UX', 'AI UX', 'Mobile & Web Apps'
  ]

  const principles = [
    ['Clarity before decoration', 'Every screen should make the current state, next action, and consequence easy to understand.'],
    ['Evidence over opinion', 'I prefer grounding design decisions in research, audits, session recordings, usability findings, and product context.'],
    ['Systems over isolated screens', 'Good products need repeatable patterns, not one-off UI decisions that become difficult to maintain.'],
    ['Polish with purpose', 'Visual craft matters most when it improves confidence, scanability, hierarchy, and perceived product quality.'],
  ]

  return (
    <main className="noise relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(114,112,255,0.18),transparent_34rem)]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
      <div className="relative z-10">
        <Navigation />

        <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
            <a href="#/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-white">← Back home</a>
            <p className="mb-5 inline-flex rounded-full border border-indigo-300/15 bg-indigo-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-indigo-200">About Insan</p>
            <h1 className="text-balance text-5xl font-semibold tracking-[-0.075em] text-white md:text-7xl lg:text-8xl">Product designer for complex, business-critical systems.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400 md:text-xl md:leading-9">I’m a Product Designer from Indonesia with 6+ years of experience designing SaaS, fintech, CRM, gaming, education, AI, and design tooling products. I enjoy turning messy workflows, dense information, and operational complexity into clear product experiences teams can ship.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={RESUME_URL}>Resume <Download className="h-4 w-4" /></Button>
              <Button href="mailto:hello.insanz@gmail.com" variant="secondary">Email Me <Mail className="h-4 w-4" /></Button>
              <Button href="https://www.linkedin.com/in/insannurjaman/" variant="ghost">LinkedIn <ArrowUpRight className="h-4 w-4" /></Button>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }} className="glass relative overflow-hidden rounded-[2.4rem] p-5">
            <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="relative rounded-[1.8rem] border border-white/[0.08] bg-[#07101B] p-6">
              <div className="mb-8 flex items-center gap-5">
                <div className="grid h-20 w-20 place-items-center rounded-[1.75rem] bg-white text-2xl font-black text-slate-950">IP</div>
                <div>
                  <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white">Insan Pratama</h2>
                  <p className="mt-1 text-sm text-slate-500">Product Designer · Remote from Indonesia</p>
                </div>
              </div>
              <div className="grid gap-3">
                {[
                  ['Focus', 'Complex SaaS, fintech, AI, CRM, design systems'],
                  ['Best at', 'Simplifying workflows, status, decisions, and dashboards'],
                  ['Working style', 'Structured, practical, detail-oriented, product-minded'],
                  ['Open to', 'Remote product design roles and global teams'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-600">{label}</p>
                    <p className="mt-2 text-sm font-medium leading-6 text-slate-200">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <SectionHeader eyebrow="Strengths" title="The value I bring to product teams." description="My strongest work happens in products where clarity, system thinking, and polished execution need to work together." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {strengths.map(([title, description], index) => (
              <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="glass rounded-[1.75rem] p-6">
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-white text-sm font-bold text-slate-950">{index + 1}</div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-indigo-300/90">Experience Snapshot</p>
              <h2 className="text-balance text-4xl font-semibold tracking-[-0.055em] text-white md:text-6xl">I connect product thinking, UX systems, and visual craft.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-400">Across my work, I focus on making products easier to understand, faster to operate, and more practical for teams to build and maintain.</p>
            </motion.div>
            <div className="grid gap-4">
              {experience.map(([title, description], index) => (
                <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="glass rounded-[1.75rem] p-5">
                  <div className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-indigo-400/15 text-sm font-bold text-indigo-200">{index + 1}</span>
                    <div>
                      <h3 className="font-semibold text-white">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-400">{description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="glass relative overflow-hidden rounded-[2.4rem] p-8 md:p-12">
            <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-indigo-200">Toolkit</p>
                <h2 className="text-balance text-4xl font-semibold tracking-[-0.055em] text-white md:text-6xl">Tools and skills I use to move from ambiguity to delivery.</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {toolkit.map((item) => (
                  <span key={item} className="rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <SectionHeader eyebrow="Working Principles" title="How I approach complex product work." description="These are the rules I use to keep design decisions useful, defensible, and implementation-friendly." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {principles.map(([title, description], index) => (
              <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="glass rounded-[1.75rem] p-6">
                <Check className="mb-5 h-5 w-5 text-indigo-200" />
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-24 pt-16 md:px-8 md:pb-32 md:pt-24">
          <div className="glass relative overflow-hidden rounded-[2.4rem] p-8 text-center md:p-14">
            <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="relative mx-auto max-w-3xl">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-indigo-200">Contact</p>
              <h2 className="text-balance text-4xl font-semibold tracking-[-0.06em] text-white md:text-6xl">Let’s build clearer products.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-400">I’m open to product design roles and projects where complex workflows, product systems, and polished execution matter.</p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="mailto:hello.insanz@gmail.com">Email Me <Mail className="h-4 w-4" /></Button>
                <Button href="#/" variant="secondary">Back Home <ArrowRight className="h-4 w-4" /></Button>
                <Button href={RESUME_URL} variant="ghost">Resume <Download className="h-4 w-4" /></Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash)

  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  if (route.startsWith('#/about')) {
    return <AboutPage />
  }

  if (route.startsWith('#/case-studies/tictag-insight-agent')) {
    return <TictagCaseStudyPage />
  }

  if (route.startsWith('#/case-studies/saphyte')) {
    return <SaphyteCaseStudyPage />
  }

  return (
    <main className="noise relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(114,112,255,0.16),transparent_34rem)]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <Metrics />
        <Work />
        <Process />
        <Systems />
        <AISection />
        <Writing />
        <About />
        <Contact />
      </div>
    </main>
  )
}
