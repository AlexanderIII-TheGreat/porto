import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Plus,
  Send,
  Sun,
  X,
} from 'lucide-react'
import {
  credentials,
  education,
  groups,
  heroPhrases,
  impactStats,
  jobs,
  profile,
  projects,
} from './data/profile'
import BrandIcon from './components/BrandIcon'
import {
  CountUp,
  EASE_LUX,
  LiveClock,
  PageShell,
  Reveal,
  RotatingDisplayName,
  SpotlightTile,
  TechMarquee,
} from './components/MotionPrimitives'

const ROUTES = ['home', 'about', 'portfolio', 'stack', 'contact']

const SUBPAGES = [
  ['about', 'About'],
  ['portfolio', 'Portfolio'],
  ['stack', 'Stack'],
  ['contact', 'Contact'],
]

const marqueeStack = [
  'Go',
  'Python',
  'React',
  'TypeScript',
  'Next.js',
  'Laravel',
  'Docker',
  'AWS',
  'Azure',
  'MySQL',
  'Redis',
  'Nginx',
]

function parseRoute() {
  const clean = window.location.hash.replace(/^#\/?/, '').toLowerCase()
  return ROUTES.includes(clean) ? clean : 'home'
}

function TopBar({ route, navigate, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const isDark = theme === 'dark'

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 14)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`portal-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap status-bar">
        {route === 'home' ? (
          <a
            href="#/"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault()
              navigate('home')
            }}
          >
            <img src="/monogram.svg" width="24" height="23" alt="" />
            <span className="brand-full">{profile.name}</span>
            <span className="brand-short">{profile.firstName} Abdiffatir</span>
          </a>
        ) : (
          <button
            type="button"
            className="back-home-btn"
            onClick={() => navigate('home')}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Home</span>
          </button>
        )}

        {route === 'home' ? (
          <p className="status-center home-role">{profile.role}</p>
        ) : (
          <nav className="status-center" aria-label="Navigasi halaman">
            <div className="subnav-links">
              {SUBPAGES.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className="subnav-btn"
                  aria-current={route === id ? 'page' : undefined}
                  onClick={() => navigate(id)}
                >
                  {route === id && (
                    <motion.span
                      className="subnav-pill"
                      layoutId="subnav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </nav>
        )}

        <div className="status-right">
          <LiveClock />
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Ubah ke mode terang' : 'Ubah ke mode gelap'}
            title={isDark ? 'Mode terang' : 'Mode gelap'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -40, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 40, scale: 0.7 }}
                transition={{ duration: 0.22, ease: EASE_LUX }}
                style={{ display: 'grid', placeItems: 'center' }}
              >
                {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </header>
  )
}

function MobileSubnav({ route, navigate }) {
  return (
    <nav className="mobile-subnav" aria-label="Navigasi cepat">
      {SUBPAGES.map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-current={route === id ? 'page' : undefined}
          onClick={() => navigate(id)}
        >
          {label}
        </button>
      ))}
    </nav>
  )
}

function HomePage({ navigate, heroPaused, onTogglePause }) {
  return (
    <PageShell routeKey="home">
      <section className="portal-home" aria-label="Portal portofolio">
        <div className="wrap portal-stage">
          <h1 className="sr">{profile.name}, {profile.role}</h1>

          <RotatingDisplayName
            phrases={heroPhrases}
            paused={heroPaused}
            onTogglePause={onTogglePause}
          />

          <div className="bento-grid">
            <SpotlightTile
              className="tile-about"
              delay={0.05}
              onClick={() => navigate('about')}
              ariaLabel="Buka halaman About dan Pengalaman"
            >
              <div className="tile-top">
                <span className="tile-kicker">Co-CTO · PT Andara Rejo Makmur</span>
                <p className="tile-lead">
                  Memimpin 10 anggota tim IT dan membangun platform PropTech berbasis Agentic AI.
                </p>
              </div>
              <div className="tile-bottom">
                <span className="tile-label">About</span>
                <span className="tile-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </SpotlightTile>

            <SpotlightTile
              className="tile-portfolio"
              delay={0.11}
              onClick={() => navigate('portfolio')}
              ariaLabel="Buka halaman Portfolio 5 Project Experience"
            >
              <div className="tile-top">
                <span className="tile-kicker">5 Project Experience</span>
                <p className="tile-lead">
                  Studi kasus sistem enterprise dan Agentic AI: dari analisis leads BANT, otomasi sales, ERP real-time BI, hingga Super App nasional.
                </p>
                <div className="tile-metrics" aria-hidden="true">
                  <span className="metric-chip"><strong>BANT</strong> Lead AI</span>
                  <span className="metric-chip"><strong>200+</strong> Klien</span>
                  <span className="metric-chip"><strong>200K+</strong> Users</span>
                </div>
              </div>
              <div className="tile-bottom">
                <span className="tile-label">Portfolio</span>
                <span className="tile-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </SpotlightTile>

            <SpotlightTile
              className="tile-contact"
              delay={0.17}
              onClick={() => navigate('contact')}
              ariaLabel="Buka halaman Contact"
            >
              <div className="tile-top">
                <span className="tile-kicker">Kolaborasi &amp; Karier</span>
                <p className="tile-lead">
                  Terbuka untuk diskusi arsitektur sistem, solusi AI bisnis, dan kepemimpinan engineering.
                </p>
                <div className="tile-metrics contact-metrics" aria-hidden="true">
                  <span className="metric-chip">
                    <Mail size={13} style={{ color: 'var(--indigo)' }} />
                    {profile.email}
                  </span>
                  <span className="metric-chip">
                    <MessageCircle size={13} style={{ color: 'var(--indigo)' }} />
                    {profile.phone}
                  </span>
                </div>
              </div>
              <div className="tile-bottom">
                <span className="tile-label">Contact</span>
                <span className="tile-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </SpotlightTile>

            <SpotlightTile
              className="tile-portrait"
              delay={0.23}
              onClick={() => navigate('about')}
              ariaLabel="Foto profil Abiyyu, buka halaman About"
            >
              <img
                src="/assets/profile.jpeg"
                width="853"
                height="1280"
                fetchPriority="high"
                alt="Abiyyu Abdiffatir Al Majid"
              />
            </SpotlightTile>

            <SpotlightTile
              className="tile-stack"
              delay={0.29}
              onClick={() => navigate('stack')}
              ariaLabel="Buka halaman Tech Stack dan keahlian"
            >
              <TechMarquee items={marqueeStack} />
              <span className="stack-hover-hint" aria-hidden="true">Stack ↗</span>
            </SpotlightTile>

            <SpotlightTile
              className="tile-resume"
              delay={0.35}
              href={profile.cvPath}
              download
              ariaLabel="Unduh CV PDF terbaru Abiyyu"
            >
              <div className="tile-top">
                <span className="tile-kicker">CV PDF Terbaru</span>
              </div>
              <div className="tile-bottom" style={{ marginTop: 8 }}>
                <span className="tile-label">Resume</span>
                <span className="tile-arrow" aria-hidden="true">
                  <Download size={17} />
                </span>
              </div>
            </SpotlightTile>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

function AboutPage({ navigate, onOpenCert }) {
  const [expanded, setExpanded] = useState(jobs[0].id)

  return (
    <PageShell routeKey="about">
      <div className="wrap subpage">
        <MobileSubnav route="about" navigate={navigate} />

        <div className="page-hero">
          <p className="page-kicker">Profil &amp; Rekam Jejak</p>
          <h1 className="page-title">
            About <span>Abiyyu.</span>
          </h1>
        </div>

        <Reveal className="about-editorial">
          <div className="about-stats-col">
            {impactStats.map((stat) => (
              <div key={stat.label} className="mini-stat">
                <strong>
                  <CountUp amount={stat.value} />
                  {stat.suffix}
                </strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="about-narrative">
            {profile.aboutParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </Reveal>

        <section className="sub-block" aria-labelledby="exp-heading">
          <div className="sub-block-head">
            <h2 id="exp-heading">Pengalaman Profesional</h2>
            <a href={profile.cvPath} download className="btn btn-secondary">
              <Download size={15} aria-hidden="true" />
              Unduh CV
            </a>
          </div>

          <div className="jobs-grid">
            {jobs.map((job) => {
              const open = expanded === job.id
              return (
                <Reveal key={job.id} as="article" className="job-card">
                  <div className="job-head">
                    <span className="job-period">{job.index} / {job.period}</span>
                    <span className="job-type">{job.type}</span>
                  </div>
                  <h3>{job.title}</h3>
                  <p className="job-company">{job.company}</p>
                  <p className="job-summary">{job.summary}</p>

                  <button
                    type="button"
                    className="job-toggle"
                    aria-expanded={open}
                    aria-controls={`exp-${job.id}`}
                    onClick={() => setExpanded(open ? null : job.id)}
                  >
                    <Plus size={16} aria-hidden="true" />
                    <span>{open ? 'Tutup rincian kontribusi' : 'Lihat rincian kontribusi'}</span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`exp-${job.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: EASE_LUX }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="job-details">
                          {job.details.map(([title, desc]) => (
                            <div key={title} className="job-detail-box">
                              <strong>{title}</strong>
                              <p>{desc}</p>
                            </div>
                          ))}
                          {job.channels && (
                            <div className="job-channels">
                              {job.channels.map((name) => (
                                <span key={name} className="channel-pill">
                                  <BrandIcon name={name} size={15} />
                                  {name}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              )
            })}
          </div>
        </section>

        <section className="sub-block credentials-band" aria-label="Pendidikan dan sertifikasi">
          <Reveal className="edu-panel">
            <div>
              <p className="page-kicker">Pendidikan</p>
              <h3>{education.school}</h3>
              <p className="edu-major">{education.major}</p>
              <p className="edu-period">
                <GraduationCap size={16} aria-hidden="true" />
                {education.period}
              </p>
            </div>

            <div className="edu-mentor-box">
              <strong>
                <CountUp amount={education.mentoredCount} />+
              </strong>
              <span>Siswa Web Development Dibimbing</span>
              <p>{education.mentoringSummary}</p>
            </div>
          </Reveal>

          <Reveal className="certs-panel" delay={0.06}>
            <p className="page-kicker">Lisensi &amp; Sertifikasi</p>
            <div className="cert-list">
              {credentials.map(([name, issuer, file]) => {
                const inner = (
                  <>
                    <span className="cert-logo">
                      <BrandIcon name={issuer} size={28} />
                    </span>
                    <span className="cert-info">
                      <strong>{name}</strong>
                      <small>{issuer}</small>
                    </span>
                    {file && <ExternalLink size={16} style={{ color: 'var(--indigo)' }} aria-hidden="true" />}
                  </>
                )
                return file ? (
                  <button
                    key={name}
                    type="button"
                    className="cert-item"
                    onClick={() => onOpenCert({ name, issuer, file })}
                    aria-label={`Lihat sertifikat ${name}`}
                  >
                    {inner}
                  </button>
                ) : (
                  <div key={name} className="cert-item">{inner}</div>
                )
              })}
            </div>
          </Reveal>
        </section>
      </div>
    </PageShell>
  )
}

function PortfolioPage({ navigate }) {
  const [openId, setOpenId] = useState(projects[0].id)

  return (
    <PageShell routeKey="portfolio">
      <div className="wrap subpage">
        <MobileSubnav route="portfolio" navigate={navigate} />

        <div className="page-hero">
          <p className="page-kicker">Project Experience</p>
          <h1 className="page-headline">
            Lima sistem nyata di persimpangan <span>enterprise dan Agentic AI.</span>
          </h1>
        </div>

        <div className="typo-projects">
          {projects.map((project, idx) => {
            const isOpen = openId === project.id
            return (
              <Reveal key={project.id} as="article" className="typo-project-card" delay={idx * 0.04}>
                <div className="typo-project-top">
                  <span className="typo-index">{project.index}</span>
                  <div>
                    <div className="typo-meta">
                      <span>{project.category}</span>
                      <span className="typo-company">{project.company}</span>
                    </div>
                    <h2>{project.title}</h2>
                    <p className="typo-summary">{project.summary}</p>
                  </div>
                  <span className="typo-metric-badge">{project.metric}</span>
                </div>

                <div className="typo-footer-row">
                  <div className="typo-tags">
                    {project.stack.map((tech) => (
                      <span key={tech} className="typo-tag">{tech}</span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="job-toggle"
                    style={{ marginTop: 0 }}
                    aria-expanded={isOpen}
                    aria-controls={`proj-${project.id}`}
                    onClick={() => setOpenId(isOpen ? null : project.id)}
                  >
                    <Plus size={16} aria-hidden="true" />
                    <span>{isOpen ? 'Tutup arsitektur' : 'Lihat arsitektur & dampak'}</span>
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`proj-${project.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: EASE_LUX }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="typo-detail-grid">
                        <div className="typo-detail-col">
                          <strong>Tantangan</strong>
                          <p>{project.challenge}</p>
                        </div>
                        <div className="typo-detail-col">
                          <strong>Arsitektur &amp; Solusi</strong>
                          <p>{project.architecture}</p>
                        </div>
                        <div className="typo-detail-col">
                          <strong>Dampak Utama</strong>
                          <ul>
                            {project.impact.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </div>
      </div>
    </PageShell>
  )
}

function StackPage({ navigate }) {
  const [filter, setFilter] = useState('Semua')
  const [selected, setSelected] = useState(null)
  const categories = ['Semua', ...groups.map((g) => g.short)]
  const visible = groups.filter((g) => filter === 'Semua' || g.short === filter)

  return (
    <PageShell routeKey="stack">
      <div className="wrap subpage">
        <MobileSubnav route="stack" navigate={navigate} />

        <div className="page-hero">
          <p className="page-kicker">Keahlian &amp; Arsitektur</p>
          <h1 className="page-headline">
            Teknologi yang saya gunakan membangun <span>sistem produksi.</span>
          </h1>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter kategori stack">
          {categories.map((name) => {
            const active = filter === name
            return (
              <button
                key={name}
                type="button"
                className="filter-tab"
                aria-pressed={active}
                onClick={() => {
                  setFilter(name)
                  setSelected(null)
                }}
              >
                {active && (
                  <motion.span
                    className="filter-pill"
                    layoutId="stack-page-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span>{name}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            className="skill-groups"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: EASE_LUX }}
          >
            {visible.map((group) => (
              <div key={group.name} className="skill-group-card">
                <h2>{group.name}</h2>
                <div className="skill-chips">
                  {group.skills.map(([name, desc, Icon]) => {
                    const isSelected = selected?.name === name
                    return (
                      <button
                        key={name}
                        type="button"
                        className="skill-chip"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelected(isSelected ? null : { name, desc, group: group.name })
                        }
                      >
                        {Icon ? <Icon size={17} aria-hidden="true" /> : <BrandIcon name={name} size={19} />}
                        <span>{name}</span>
                      </button>
                    )
                  })}
                </div>

                <AnimatePresence>
                  {selected && selected.group === group.name && (
                    <motion.div
                      className="skill-detail-banner"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.24, ease: EASE_LUX }}
                    >
                      <div>
                        <strong>{selected.name}</strong>
                        <p>{selected.desc}</p>
                      </div>
                      <button
                        type="button"
                        aria-label="Tutup detail keahlian"
                        onClick={() => setSelected(null)}
                        style={{ minWidth: 36, minHeight: 36, display: 'grid', placeItems: 'center' }}
                      >
                        <X size={18} aria-hidden="true" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </PageShell>
  )
}

function ContactPage({ navigate }) {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(null)

  function copyEmail() {
    navigator.clipboard?.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  function handleSend(channel) {
    if (!name.trim() || !message.trim()) {
      setStatus({ type: 'error', text: 'Mohon isi nama dan ringkasan pesan terlebih dahulu.' })
      return
    }
    const body = `Halo Abiyyu,\n\nNama: ${name.trim()}\nEmail: ${email.trim() || '-'}\n\n${message.trim()}`
    if (channel === 'whatsapp') {
      window.open(`${profile.whatsapp}?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer')
      setStatus({ type: 'ok', text: 'Membuka draf pesan di WhatsApp.' })
    } else {
      const subject = `Diskusi dari ${name.trim()}`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus({ type: 'ok', text: 'Membuka aplikasi email dengan draf pesan Anda.' })
    }
  }

  return (
    <PageShell routeKey="contact">
      <div className="wrap subpage">
        <MobileSubnav route="contact" navigate={navigate} />

        <div className="page-hero">
          <p className="page-kicker">Kontak</p>
          <h1 className="page-headline">
            Lebih suka langsung terhubung? Kirim pesan dan mari bahas <span>langkah berikutnya.</span>
          </h1>
        </div>

        <div className="contact-layout">
          <div className="contact-info-stack">
            <div className="contact-field">
              <span className="label">Email</span>
              <p className="contact-value">{profile.email}</p>
              <div className="contact-inline-actions">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  <Mail size={15} aria-hidden="true" />
                  Kirim Email
                </a>
                <button type="button" className="btn btn-secondary" onClick={copyEmail}>
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  {copied ? 'Disalin' : 'Salin Email'}
                </button>
              </div>
            </div>

            <div className="contact-field">
              <span className="label">Telepon / WhatsApp</span>
              <p className="contact-value">{profile.phone}</p>
              <div className="contact-inline-actions">
                <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <MessageCircle size={15} aria-hidden="true" />
                  Chat WhatsApp
                </a>
              </div>
            </div>

            <div className="contact-field">
              <span className="label">Tautan &amp; Lokasi</span>
              <p style={{ fontSize: 15, color: 'var(--ink-secondary)', marginBottom: 12, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={15} aria-hidden="true" />
                {profile.location}
              </p>
              <div className="contact-inline-actions">
                <a href={profile.website} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <Globe size={15} aria-hidden="true" />
                  {profile.websiteLabel}
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <BrandIcon name="GitHub" size={16} />
                  GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <BrandIcon name="LinkedIn" size={16} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <form
            className="contact-form-card"
            onSubmit={(e) => {
              e.preventDefault()
              handleSend('email')
            }}
          >
            <div className="field-group">
              <label htmlFor="c-name">Nama Lengkap</label>
              <input
                id="c-name"
                type="text"
                placeholder="Nama Anda"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="c-email">Email</label>
              <input
                id="c-email"
                type="email"
                placeholder="email@perusahaan.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="c-msg">Kebutuhan atau Pesan</label>
              <textarea
                id="c-msg"
                placeholder="Ceritakan singkat mengenai proyek, peluang peran, atau kebutuhan sistem AI Anda..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            {status && (
              <div className={status.type === 'error' ? 'form-error' : 'form-feedback'} role="status">
                {status.text}
              </div>
            )}

            <div className="contact-inline-actions" style={{ marginTop: 0 }}>
              <button type="submit" className="btn btn-primary">
                <Send size={15} aria-hidden="true" />
                Kirim via Email
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => handleSend('whatsapp')}
              >
                <MessageCircle size={15} aria-hidden="true" />
                Kirim via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </PageShell>
  )
}

function CertModal({ cert, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!cert) return
    const prev = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'

    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      if (prev instanceof HTMLElement) prev.focus()
    }
  }, [cert, onClose])

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            className="modal-card"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE_LUX }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="modal-close"
              aria-label="Tutup sertifikat"
              onClick={onClose}
            >
              <X size={20} aria-hidden="true" />
            </button>
            <p className="page-kicker" style={{ marginBottom: 6 }}>Sertifikat / {cert.issuer}</p>
            <h3 id="cert-modal-title" style={{ fontSize: 24, letterSpacing: '-0.03em', paddingRight: 48 }}>
              {cert.name}
            </h3>
            <img
              className="modal-cert-img"
              src={`/certification/${cert.file}`}
              alt={`Sertifikat ${cert.name} dari ${cert.issuer}`}
              width="1200"
              height="850"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const [route, setRoute] = useState(parseRoute)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('porto-theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })
  const [heroPaused, setHeroPaused] = useState(false)
  const [cert, setCert] = useState(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#000000' : '#f6f7fd')
    try {
      localStorage.setItem('porto-theme', theme)
    } catch {
      // ignore storage restrictions
    }
  }, [theme])

  useEffect(() => {
    function onHash() {
      setRoute(parseRoute())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function navigate(target) {
    const nextHash = target === 'home' ? '#/' : `#/${target}`
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash
    } else {
      setRoute(target)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip">
        Lewati navigasi
      </a>
      <TopBar
        route={route}
        navigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />
      <main id="main">
        <AnimatePresence mode="wait">
          {route === 'home' && (
            <HomePage
              key="home"
              navigate={navigate}
              heroPaused={heroPaused}
              onTogglePause={() => setHeroPaused((p) => !p)}
            />
          )}
          {route === 'about' && (
            <AboutPage key="about" navigate={navigate} onOpenCert={setCert} />
          )}
          {route === 'portfolio' && (
            <PortfolioPage key="portfolio" navigate={navigate} />
          )}
          {route === 'stack' && (
            <StackPage key="stack" navigate={navigate} />
          )}
          {route === 'contact' && (
            <ContactPage key="contact" navigate={navigate} />
          )}
        </AnimatePresence>
      </main>
      <CertModal cert={cert} onClose={() => setCert(null)} />
    </MotionConfig>
  )
}
