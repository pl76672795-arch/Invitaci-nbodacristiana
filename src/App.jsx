import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  CalendarPlus,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Gift,
  Heart,
  MapPin,
  Send,
  Sparkles,
  Users,
} from 'lucide-react'
import { WEDDING_CONFIG } from './config/weddingConfig'
import EnvelopeGate from './components/EnvelopeGate'
import AudioPlayer from './components/AudioPlayer'
import FloatingMotes from './components/FloatingMotes'
import PasesGenerator from './components/PasesGenerator'

function ChristianCross({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2V30M5 10H19"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="12" cy="10" r="1.4" fill="currentColor" />
    </svg>
  )
}

function SectionDivider() {
  return (
    <div className="my-5 flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gold/60" />
      <ChristianCross className="h-5 w-4 text-gold" />
      <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

function useCountdown(targetIso) {
  const compute = () => {
    const diff = Math.max(0, new Date(targetIso).getTime() - Date.now())
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((diff / (1000 * 60)) % 60)
    const seconds = Math.floor((diff / 1000) % 60)
    return { days, hours, minutes, seconds }
  }

  const [timeLeft, setTimeLeft] = useState(compute)
  useEffect(() => {
    const id = setInterval(() => setTimeLeft(compute()), 1000)
    return () => clearInterval(id)
  }, [targetIso])

  return timeLeft
}

export default function App() {
  const isPasesRoute = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.location.pathname.toLowerCase().includes('/pases')
  }, [])

  const urlParams = useMemo(() => {
    if (typeof window === 'undefined') return { name: '', passes: '' }
    const sp = new URLSearchParams(window.location.search)
    return {
      name: (sp.get('invitado') || '').trim(),
      passes: (sp.get('pases') || '').trim(),
    }
  }, [])

  const [isGateOpen, setIsGateOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [copiedKey, setCopiedKey] = useState('')
  const [rsvpName, setRsvpName] = useState(urlParams.name)
  const [rsvpStatus, setRsvpStatus] = useState('si')
  const [rsvpCount, setRsvpCount] = useState(urlParams.passes || '1')
  const [rsvpNote, setRsvpNote] = useState('')

  const audioRef = useRef(null)
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroBgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const countdown = useCountdown(WEDDING_CONFIG.date.iso)

  if (isPasesRoute) {
    return <PasesGenerator />
  }

  const startMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.72
    const p = audio.play()
    if (p && typeof p.then === 'function') {
      p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
    }
  }

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      startMusic()
    }
  }

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(''), 2000)
    } catch {
      // Fallback silencioso
    }
  }

  const handleRsvpSubmit = (e) => {
    e.preventDefault()
    const guest = rsvpName.trim() || 'Invitado'
    const statusLine =
      rsvpStatus === 'si'
        ? `Sí, confirmo mi asistencia con mucha alegría (${rsvpCount} ${Number(rsvpCount) === 1 ? 'persona' : 'personas'}).`
        : 'Con mucha pena no podré asistir, pero les envío mis mejores deseos y bendiciones.'
    const extra = rsvpNote.trim() ? `\nMensaje para los novios: ${rsvpNote.trim()}` : ''
    const text = `¡Hola Sam y Edita! Soy *${guest}*.\n${statusLine}${extra}`
    window.open(
      `https://wa.me/${WEDDING_CONFIG.rsvp.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <div className="paper-texture relative min-h-screen overflow-x-hidden text-olive">
      <audio ref={audioRef} src={WEDDING_CONFIG.media.musicSrc} loop preload="auto" />

      {!isGateOpen && (
        <EnvelopeGate
          guestName={urlParams.name}
          guestPasses={urlParams.passes}
          onOpened={() => setIsGateOpen(true)}
          onStartMusic={startMusic}
        />
      )}

      {isGateOpen && <FloatingMotes />}
      {isGateOpen && <AudioPlayer isPlaying={isPlaying} onToggle={toggleMusic} />}

      {/* ================= HERO EDITORIAL HD ================= */}
      <header
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-16 text-center"
      >
        <motion.div
          style={{ y: heroBgY }}
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        >
          <img
            src={WEDDING_CONFIG.media.heroBackdrop}
            alt="Santuario iluminado con rosas blancas y olivo"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory/75 via-ivory/60 to-ivory" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto flex max-w-xl flex-col items-center"
        >
          <ChristianCross className="h-7 w-5 text-gold-dark" />

          <p className="mt-4 font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-olive/80 sm:text-xs">
            {WEDDING_CONFIG.couple.tagline}
          </p>

          <p className="mt-2 font-serif text-base italic text-olive/80 sm:text-lg">
            Nos unimos en santo matrimonio
          </p>

          <h1 className="gold-shimmer mt-4 px-2 font-script text-[4.5rem] leading-[1.05] sm:text-[6.2rem]">
            {WEDDING_CONFIG.couple.display}
          </h1>

          {/* Engraved Date Bar */}
          <div className="mt-6 flex items-center gap-4 border-y border-gold/45 px-6 py-3 backdrop-blur-[2px]">
            <span className="font-display text-xs uppercase tracking-[0.26em] text-olive sm:text-sm">
              {WEDDING_CONFIG.date.dayLabel}
            </span>
            <span className="h-4 w-[1px] bg-gold/55" />
            <span className="font-display text-2xl font-semibold tracking-[0.14em] text-gold-dark sm:text-3xl">
              {WEDDING_CONFIG.date.dayNumber}
            </span>
            <span className="h-4 w-[1px] bg-gold/55" />
            <span className="font-display text-xs uppercase tracking-[0.26em] text-olive sm:text-sm">
              {WEDDING_CONFIG.date.month} · {WEDDING_CONFIG.date.year}
            </span>
          </div>

          <blockquote className="mt-8 max-w-md font-serif text-lg italic leading-relaxed text-olive/90 sm:text-xl">
            {WEDDING_CONFIG.verses.hero.text}
          </blockquote>
          <cite className="mt-2 font-display text-[11px] not-italic uppercase tracking-[0.28em] text-gold-dark">
            — {WEDDING_CONFIG.verses.hero.ref} —
          </cite>

          {/* Personalized Pass Card if URL includes ?invitado=... */}
          {urlParams.name && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="editorial-frame mt-8 w-full max-w-sm rounded-2xl px-6 py-4 shadow-editorial"
            >
              <p className="font-sans text-[9px] font-medium uppercase tracking-[0.28em] text-gold-dark">
                Pase reservado para
              </p>
              <p className="mt-1 font-serif text-2xl font-medium italic text-olive">
                {urlParams.name}
              </p>
              {urlParams.passes && (
                <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.2em] text-olive/70">
                  {urlParams.passes} {Number(urlParams.passes) === 1 ? 'lugar reservado' : 'lugares reservados'}
                </p>
              )}
            </motion.div>
          )}
        </motion.div>

        <motion.a
          href="#bendicion"
          aria-label="Desplazar hacia abajo"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 mt-10 flex flex-col items-center gap-1 text-olive/60 transition hover:text-gold-dark"
        >
          <span className="font-sans text-[9px] uppercase tracking-[0.28em]">Descubrir</span>
          <ChevronDown className="h-4 w-4" />
        </motion.a>
      </header>

      <main className="relative z-20 mx-auto max-w-3xl space-y-20 px-4 pb-20 sm:px-6">
        {/* ================= BENDICIÓN, PADRES Y PADRINOS ================= */}
        <motion.section
          id="bendicion"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="editorial-frame overflow-hidden rounded-[2rem] p-6 text-center shadow-editorial sm:p-10"
        >
          <div className="mx-auto max-w-xs overflow-hidden rounded-2xl border border-gold/25 shadow-sm">
            <img
              src={WEDDING_CONFIG.media.oliveFrame}
              alt="Marco de rosas blancas y ramas de olivo"
              className="h-auto w-full object-cover"
              loading="lazy"
            />
          </div>

          <p className="mt-7 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-gold-dark">
            Gratitud y Honor
          </p>
          <h2 className="mt-2 font-script text-5xl text-olive sm:text-6xl">
            Con la bendición de nuestros padres
          </h2>

          <p className="mx-auto mt-3 max-w-md font-serif text-lg italic leading-relaxed text-olive/80">
            {WEDDING_CONFIG.verses.family.text}
          </p>
          <p className="mt-1 font-display text-[10px] uppercase tracking-[0.26em] text-gold-dark">
            {WEDDING_CONFIG.verses.family.ref}
          </p>

          <SectionDivider />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-gold/20 bg-cream/60 px-5 py-6">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                {WEDDING_CONFIG.parents.groom.label}
              </p>
              <p className="mt-3 font-serif text-xl font-medium text-olive">
                {WEDDING_CONFIG.parents.groom.father}
              </p>
              <p className="my-1 font-script text-2xl text-gold">&amp;</p>
              <p className="font-serif text-xl font-medium text-olive">
                {WEDDING_CONFIG.parents.groom.mother}
              </p>
            </div>

            <div className="rounded-2xl border border-gold/20 bg-cream/60 px-5 py-6">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                {WEDDING_CONFIG.parents.bride.label}
              </p>
              <p className="mt-3 font-serif text-xl font-medium text-olive">
                {WEDDING_CONFIG.parents.bride.father}
              </p>
              <p className="my-1 font-script text-2xl text-gold">&amp;</p>
              <p className="font-serif text-xl font-medium text-olive">
                {WEDDING_CONFIG.parents.bride.mother}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-gold-dark">
              Nuestros Padrinos
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WEDDING_CONFIG.godparents.map((gp) => (
                <div
                  key={gp.role}
                  className="rounded-2xl border border-gold/20 bg-ivory/90 px-5 py-5"
                >
                  <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    {gp.role}
                  </p>
                  <p className="mt-2 font-serif text-lg leading-snug text-olive">{gp.names}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* ================= CUENTA REGRESIVA & CALENDARIO HD ================= */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="text-center"
        >
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.32em] text-gold-dark">
            Reserva la Fecha
          </p>
          <h2 className="mt-2 font-script text-5xl text-olive sm:text-6xl">
            Faltan muy pocos días
          </h2>
          <p className="mt-1 font-display text-xs uppercase tracking-[0.24em] text-olive/70">
            {WEDDING_CONFIG.date.fullText}
          </p>

          <div className="mt-7 grid grid-cols-4 gap-2.5 sm:gap-4">
            {[
              { label: 'Días', value: countdown.days },
              { label: 'Horas', value: countdown.hours },
              { label: 'Min', value: countdown.minutes },
              { label: 'Seg', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="editorial-frame rounded-2xl px-2 py-4 shadow-editorial sm:py-6"
              >
                <span className="block font-display text-2xl font-semibold text-olive sm:text-4xl">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="mt-1 block font-sans text-[9px] uppercase tracking-[0.22em] text-gold-dark sm:text-[10px]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* HD Trimmed Calendar Video (Golden Heart encircling ONLY day 6) */}
          <div className="editorial-frame mx-auto mt-8 max-w-sm overflow-hidden rounded-[2rem] p-3 shadow-editorial">
            <div className="overflow-hidden rounded-[1.5rem] bg-cream">
              <video
                src={WEDDING_CONFIG.media.calendarVideo}
                autoPlay
                loop
                muted
                playsInline
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <a
            href={WEDDING_CONFIG.date.googleCalendarUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-gold/55 bg-olive px-7 py-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory shadow-editorial transition hover:bg-olive-deep"
          >
            <CalendarPlus className="h-4 w-4 text-gold-light" />
            Agendar en Google Calendar
          </a>
        </motion.section>

        {/* ================= CEREMONIA & RECEPCIÓN CON ACUARELAS HD ================= */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="space-y-8"
        >
          <div className="text-center">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.32em] text-gold-dark">
              ¿Cuándo y Dónde?
            </p>
            <h2 className="mt-2 font-script text-5xl text-olive sm:text-6xl">
              Ceremonia &amp; Recepción
            </h2>
            <SectionDivider />
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {[WEDDING_CONFIG.venues.ceremony, WEDDING_CONFIG.venues.reception].map((venue) => (
              <article
                key={venue.title}
                className="editorial-frame flex flex-col overflow-hidden rounded-[2rem] shadow-editorial"
              >
                <div className="aspect-video w-full overflow-hidden bg-cream">
                  <img
                    src={venue.image}
                    alt={venue.place}
                    className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-1 flex-col items-center p-6 text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-cream px-3.5 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-gold-dark">
                    <Clock className="h-3 w-3" />
                    {venue.time}
                  </span>

                  <h3 className="mt-3 font-display text-lg font-semibold uppercase tracking-[0.14em] text-olive">
                    {venue.title}
                  </h3>

                  <p className="mt-2 font-serif text-2xl font-medium text-olive-deep">
                    {venue.place}
                  </p>
                  <p className="mt-1 font-serif text-base italic text-olive/75">
                    {venue.address}
                  </p>
                  <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-olive/55">
                    {venue.reference}
                  </p>

                  <a
                    href={venue.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/55 bg-ivory px-6 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-olive transition hover:bg-olive hover:text-ivory"
                  >
                    <MapPin className="h-3.5 w-3.5 text-gold-dark" />
                    Ver ubicación
                  </a>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* ================= PACTO SAGRADO (AROS HD) ================= */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative overflow-hidden rounded-[2rem] border border-gold/35 shadow-editorial"
        >
          <img
            src={WEDDING_CONFIG.media.ringsBanner}
            alt="Aros de matrimonio dorados"
            className="h-72 w-full object-cover sm:h-80"
            loading="lazy"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-olive-deep/65 px-6 text-center backdrop-blur-[1px]">
            <Sparkles className="h-5 w-5 text-gold-light" />
            <blockquote className="mt-3 max-w-lg font-serif text-xl italic leading-relaxed text-ivory sm:text-2xl">
              {WEDDING_CONFIG.verses.covenant.text}
            </blockquote>
            <cite className="mt-3 font-display text-[11px] not-italic uppercase tracking-[0.28em] text-gold-light">
              {WEDDING_CONFIG.verses.covenant.ref}
            </cite>
          </div>
        </motion.section>

        {/* ================= ITINERARIO DEL DÍA ================= */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="editorial-frame rounded-[2rem] px-6 py-9 shadow-editorial sm:px-10"
        >
          <div className="text-center">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.32em] text-gold-dark">
              Programa del Día
            </p>
            <h2 className="mt-2 font-script text-5xl text-olive">Nuestro Itinerario</h2>
            <SectionDivider />
          </div>

          <div className="relative mx-auto mt-8 max-w-md space-y-6 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-[1px] before:bg-gold/40">
            {WEDDING_CONFIG.timeline.map((step) => (
              <div key={step.title} className="relative pl-11">
                <span className="absolute left-2 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-gold bg-ivory">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-dark" />
                </span>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  {step.time}
                </p>
                <h3 className="mt-0.5 font-serif text-2xl font-medium text-olive">{step.title}</h3>
                <p className="mt-0.5 font-serif text-base italic text-olive/75">{step.detail}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ================= MESA DE REGALOS CON ACUARELA HD ================= */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="editorial-frame overflow-hidden rounded-[2rem] shadow-editorial"
        >
          <div className="aspect-video w-full overflow-hidden bg-cream">
            <img
              src={WEDDING_CONFIG.media.giftsArt}
              alt="Obsequio en lino marfil con lazo dorado"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="p-6 text-center sm:p-10">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.32em] text-gold-dark">
              Muestra de Cariño
            </p>
            <h2 className="mt-2 font-script text-5xl text-olive">Mesa de Regalos</h2>
            <p className="mx-auto mt-3 max-w-md font-serif text-lg italic leading-relaxed text-olive/80">
              {WEDDING_CONFIG.gifts.intro}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
              {/* BCP */}
              <div className="rounded-2xl border border-gold/25 bg-cream/65 p-5">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  {WEDDING_CONFIG.gifts.bank.name}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <div>
                    <span className="block font-sans text-[9px] uppercase tracking-[0.2em] text-olive/60">
                      N° de Cuenta
                    </span>
                    <span className="font-mono text-sm font-semibold text-olive">
                      {WEDDING_CONFIG.gifts.bank.account}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('bcp', WEDDING_CONFIG.gifts.bank.account)}
                    className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-ivory px-3 py-1.5 font-sans text-[10px] font-medium text-olive transition hover:bg-olive hover:text-ivory"
                  >
                    {copiedKey === 'bcp' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedKey === 'bcp' ? 'Copiado' : 'Copiar'}
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-gold/15 pt-3">
                  <div>
                    <span className="block font-sans text-[9px] uppercase tracking-[0.2em] text-olive/60">
                      CCI Interbancario
                    </span>
                    <span className="font-mono text-xs font-semibold text-olive">
                      {WEDDING_CONFIG.gifts.bank.cci}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('cci', WEDDING_CONFIG.gifts.bank.cci)}
                    className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-ivory px-3 py-1.5 font-sans text-[10px] font-medium text-olive transition hover:bg-olive hover:text-ivory"
                  >
                    {copiedKey === 'cci' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedKey === 'cci' ? 'Copiado' : 'Copiar'}
                  </button>
                </div>
              </div>

              {/* Yape & Physical Gifts */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-gold/25 bg-cream/65 p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                      Yape
                    </p>
                    <p className="mt-1 font-mono text-base font-semibold text-olive">
                      {WEDDING_CONFIG.gifts.yape.display}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('yape', WEDDING_CONFIG.gifts.yape.number)}
                    className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-ivory px-3 py-1.5 font-sans text-[10px] font-medium text-olive transition hover:bg-olive hover:text-ivory"
                  >
                    {copiedKey === 'yape' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedKey === 'yape' ? 'Copiado' : 'Copiar'}
                  </button>
                </div>

                <div className="border-t border-gold/15 pt-3">
                  <p className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    <Gift className="h-3.5 w-3.5" />
                    {WEDDING_CONFIG.gifts.physical.label}
                  </p>
                  <p className="mt-1 font-serif text-lg text-olive">
                    {WEDDING_CONFIG.gifts.physical.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ================= CELEBRACIÓN SOLO ADULTOS (SIN CÓDIGO DE VESTIMENTA) ================= */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="editorial-frame rounded-[2rem] px-6 py-8 text-center shadow-editorial sm:px-10"
        >
          <Heart className="mx-auto h-5 w-5 text-gold-dark" />
          <p className="mt-3 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-gold-dark">
            Nota Especial
          </p>
          <p className="mx-auto mt-3 max-w-lg font-serif text-xl italic leading-relaxed text-olive">
            {WEDDING_CONFIG.adultsOnly}
          </p>
        </motion.section>

        {/* ================= CONFIRMAR ASISTENCIA (RSVP WHATSAPP) ================= */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="editorial-frame rounded-[2rem] p-6 shadow-editorial sm:p-10"
        >
          <div className="text-center">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.32em] text-gold-dark">
              Acompáñanos
            </p>
            <h2 className="mt-2 font-script text-5xl text-olive">Confirmar Asistencia</h2>
            <p className="mt-2 font-serif text-lg italic text-olive/80">
              Por favor, confírmanos tu presencia para preparar todo con mucho cariño.
            </p>
          </div>

          <form onSubmit={handleRsvpSubmit} className="mx-auto mt-7 max-w-md space-y-4">
            <div>
              <label className="block font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-olive/75">
                Tu nombre completo
              </label>
              <input
                type="text"
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder="Ej. María Fernanda López"
                className="mt-1.5 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 font-serif text-lg text-olive outline-none transition focus:border-gold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRsvpStatus('si')}
                className={`rounded-xl border px-3 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition ${
                  rsvpStatus === 'si'
                    ? 'border-gold bg-olive text-ivory shadow-gold'
                    : 'border-gold/30 bg-ivory text-olive hover:border-gold'
                }`}
              >
                Sí, asistiré
              </button>
              <button
                type="button"
                onClick={() => setRsvpStatus('no')}
                className={`rounded-xl border px-3 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition ${
                  rsvpStatus === 'no'
                    ? 'border-gold bg-olive text-ivory shadow-gold'
                    : 'border-gold/30 bg-ivory text-olive hover:border-gold'
                }`}
              >
                No podré asistir
              </button>
            </div>

            {rsvpStatus === 'si' && (
              <div>
                <label className="flex items-center gap-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-olive/75">
                  <Users className="h-3.5 w-3.5 text-gold-dark" />
                  Número de asistentes
                </label>
                <select
                  value={rsvpCount}
                  onChange={(e) => setRsvpCount(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 font-serif text-lg text-olive outline-none focus:border-gold"
                >
                  {['1', '2', '3', '4', '5'].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === '1' ? 'persona' : 'personas'}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-olive/75">
                Mensaje o bendición para los novios (opcional)
              </label>
              <textarea
                rows={3}
                value={rsvpNote}
                onChange={(e) => setRsvpNote(e.target.value)}
                placeholder="Escribe unas palabras de bendición para Sam y Edita..."
                className="mt-1.5 w-full resize-none rounded-xl border border-gold/35 bg-ivory px-4 py-3 font-serif text-base text-olive outline-none transition focus:border-gold"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-olive via-olive-soft to-olive px-6 py-4 font-display text-xs font-semibold uppercase tracking-[0.22em] text-ivory shadow-editorial transition hover:brightness-110 active:scale-[0.99]"
            >
              <Send className="h-4 w-4 text-gold-light" />
              Enviar confirmación por WhatsApp
            </button>
          </form>
        </motion.section>
      </main>

      {/* ================= FOOTER CRISTIANO & CRÉDITO DISCRETO CYP ================= */}
      <footer className="relative z-20 border-t border-gold/25 bg-cream/70 px-4 py-10 text-center">
        <p className="font-script text-4xl text-olive">{WEDDING_CONFIG.couple.display}</p>
        <p className="mt-1 font-display text-[11px] uppercase tracking-[0.28em] text-gold-dark">
          06 · 02 · 2027
        </p>

        {/* Discreto y pequeñito crédito CyP Invitaciones sin número visible */}
        <div className="mt-7 flex flex-col items-center gap-1.5 text-[10px] tracking-[0.12em] text-olive/55">
          <a
            href={WEDDING_CONFIG.branding.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-gold-dark"
          >
            {WEDDING_CONFIG.branding.label}
          </a>
          <div className="flex items-center gap-2.5 text-[9.5px] text-olive/50">
            <a
              href={WEDDING_CONFIG.branding.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-gold/40 underline-offset-2 transition hover:text-olive"
            >
              Pedir uno igual
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={WEDDING_CONFIG.branding.catalogUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-gold/40 underline-offset-2 transition hover:text-olive"
            >
              Ver modelos
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
