import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import BrandIcon from './BrandIcon'

export const EASE_LUX = [0.16, 1, 0.3, 1]

export function LiveClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    function format() {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Jakarta',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
        setTime(formatted)
      } catch {
        setTime('WIB')
      }
    }
    format()
    const id = setInterval(format, 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="status-clock">
      <span>Sragen</span>
      <span className="clock-sep" aria-hidden="true">•</span>
      <span className="clock-time">{time || 'WIB'}</span>
    </span>
  )
}

export function RotatingDisplayName({ phrases, paused, onTogglePause }) {
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    if (paused || hovered) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length)
    }, 3400)
    return () => clearInterval(timer)
  }, [paused, hovered, phrases.length])

  return (
    <div
      className="giant-name-layer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="giant-name-mask">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={phrases[index]}
            className="giant-name-text"
            initial={{ y: '68%', opacity: 0, scale: 0.96 }}
            animate={{ y: '0%', opacity: 1, scale: 1 }}
            exit={{ y: '-68%', opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.68, ease: EASE_LUX }}
          >
            {phrases[index]}
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        type="button"
        className="sr"
        onClick={onTogglePause}
        aria-pressed={paused}
      >
        {paused ? 'Lanjutkan rotasi teks utama' : 'Jeda rotasi teks utama'}
      </button>
    </div>
  )
}

export function SpotlightTile({
  children,
  className = '',
  delay = 0,
  onClick,
  href,
  download,
  ariaLabel,
}) {
  const ref = useRef(null)
  const rafRef = useRef(0)

  function handlePointerMove(e) {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const el = ref.current
    const clientX = e.clientX
    const clientY = e.clientY
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${clientX - rect.left}px`)
      el.style.setProperty('--my', `${clientY - rect.top}px`)
    })
  }

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }, [])

  const motionProps = {
    ref,
    className: `bento-tile ${className}`,
    onPointerMove: handlePointerMove,
    initial: { opacity: 0, y: 24, scale: 0.985 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.68, delay, ease: EASE_LUX },
  }

  if (href) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        download={download}
        aria-label={ariaLabel}
      >
        {children}
      </motion.a>
    )
  }

  if (onClick) {
    return (
      <motion.button
        {...motionProps}
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {children}
      </motion.button>
    )
  }

  return <motion.div {...motionProps}>{children}</motion.div>
}

export function TechMarquee({ items }) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee-window" aria-hidden="true">
      <div className="marquee-track">
        {doubled.map((name, i) => (
          <span key={`${name}-${i}`} className="marquee-badge">
            <BrandIcon name={name} size={46} />
          </span>
        ))}
      </div>
    </div>
  )
}

export function PageShell({ children, routeKey }) {
  return (
    <motion.div
      key={routeKey}
      className="page-shell"
      initial={{ opacity: 0, y: 20, scale: 0.992 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -14, scale: 0.992 }}
      transition={{ duration: 0.44, ease: EASE_LUX }}
    >
      {children}
    </motion.div>
  )
}

export function Reveal({ children, delay = 0, y = 20, className = '', as = 'div' }) {
  const Component = motion[as] || motion.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.62, delay, ease: EASE_LUX }}
    >
      {children}
    </Component>
  )
}

export function CountUp({ amount }) {
  const ref = useRef(null)
  const formatted = amount.toLocaleString('id-ID')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const target = ref.current
    if (!target) return
    let frame
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const duration = 900
        function tick(now) {
          const t = Math.max(0, Math.min(1, (now - start) / duration))
          const eased = 1 - Math.pow(1 - t, 4)
          target.textContent = Math.round(amount * eased).toLocaleString('id-ID')
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.25 }
    )
    observer.observe(target)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [amount])

  return (
    <>
      <span className="sr">{formatted}</span>
      <span ref={ref} aria-hidden="true">
        {formatted}
      </span>
    </>
  )
}
