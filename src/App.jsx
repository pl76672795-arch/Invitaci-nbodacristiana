import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  Check,
  ChevronDown,
  Clock,
  Copy,
  Download,
  Gift,
  Heart,
  MapPin,
  Minus,
  Plus,
  Send,
  Sparkles,
  Users,
} from 'lucide-react'
import { WEDDING_CONFIG } from './config/weddingConfig'
import EnvelopeGate from './components/EnvelopeGate'
import FloatingMotes from './components/FloatingMotes'
import PasesGenerator from './components/PasesGenerator'
import QuickAccessStrip from './components/QuickAccessStrip'
import CountdownBand from './components/CountdownBand'
import TimelineSection from './components/TimelineSection'
import PhotoGallerySection from './components/PhotoGallerySection'
import PrayerWallSection from './components/PrayerWallSection'
import { VinylShowcase, FloatingMiniVinyl } from './components/VinylPlayer'
import { BotanicalDivider, ChristianCross, CornerFiligree } from './components/SectionOrnament'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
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
  const [trackIndex, setTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [copiedKey, setCopiedKey] = useState('')
  const [toastMsg, setToastMsg] = useState('')
  const [rsvpName, setRsvpName] = useState(urlParams.name)
  const assignedPasses = useMemo(() => {
    const n = parseInt(urlParams.passes, 10)
    return Number.isFinite(n) && n > 0 ? n : 0
  }, [urlParams.passes])
  const [rsvpStatus, setRsvpStatus] = useState('si')
  const [rsvpCount, setRsvpCount] = useState(() => {
    const n = parseInt(urlParams.passes, 10)
    return Number.isFinite(n) && n > 0 ? n : 1
  })
  const [rsvpNote, setRsvpNote] = useState('')

  const audioRef = useRef(null)
  const heroRef = useRef(null)

  const { scrollYProgress: pageProgress } = useScroll()
  const topLineScale = useSpring(pageProgress, { stiffness: 140, damping: 26 })

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '16%'])

  const activeTrack = WEDDING_CONFIG.tracks[trackIndex] || WEDDING_CONFIG.tracks[0]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0)
    const onLoadedMeta = () => setDuration(audio.duration || 0)
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('loadedmetadata', onLoadedMeta)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('loadedmetadata', onLoadedMeta)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [])

  if (isPasesRoute) {
    return <PasesGenerator />
  }

  const startMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.78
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
    } else {
      startMusic()
    }
  }

  const restartMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    setCurrentTime(0)
    startMusic()
  }

  const seekMusic = (val) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = val
    setCurrentTime(val)
  }

  const handleSelectTrack = (newIdx) => {
    if (newIdx === trackIndex) {
      if (!isPlaying) startMusic()
      return
    }
    setTrackIndex(newIdx)
    setCurrentTime(0)
    setDuration(0)
    setTimeout(() => {
      const audio = audioRef.current
      if (audio) {
        audio.load()
        audio.volume = 0.78
        audio.play().catch(() => {})
      }
    }, 60)
  }

  const handleCopy = async (key, value, label = 'Dato') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      setToastMsg(`${label} copiado`)
      setTimeout(() => setCopiedKey(''), 2000)
      setTimeout(() => setToastMsg(''), 2400)
    } catch {
      // Fallback silencioso
    }
  }

  const handleRsvpSubmit = (e) => {
    e.preventDefault()
    const guest = rsvpName.trim() || 'Invitado'
    const safeCount = assignedPasses > 0 ? Math.min(assignedPasses, Math.max(1, rsvpCount)) : 0
    const passesText =
      assignedPasses > 0
        ? ` (${safeCount} de ${assignedPasses} ${assignedPasses === 1 ? 'pase asignado' : 'pases asignados'})`
        : ''
    const statusLine =
      rsvpStatus === 'si'
        ? `Sí, confirmo mi asistencia con mucha alegría${passesText}.`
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
    <div className="paper-texture relative min-h-screen overflow-x-hidden text-olive-deep">
      <audio ref={audioRef} src={activeTrack.src} loop preload="auto" />

      {/* Ultra-thin unobtrusive golden scroll progress hairline */}
      {isGateOpen && (
        <motion.div
          style={{ scaleX: topLineScale, transformOrigin: '0%' }}
          className="fixed left-0 right-0 top-0 z-40 h-[2.5px] bg-gradient-to-r from-gold-dark via-gold to-gold-light"
          aria-hidden="true"
        />
      )}

      {!isGateOpen && (
        <EnvelopeGate
          guestName={urlParams.name}
          guestPasses={urlParams.passes}
          onOpened={() => setIsGateOpen(true)}
          onStartMusic={startMusic}
        />
      )}

      {isGateOpen && <FloatingMotes />}
      {isGateOpen && <FloatingMiniVinyl isPlaying={isPlaying} onToggle={toggleMusic} />}

      {/* Floating Copy Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full border border-gold-light/60 bg-olive-deep px-5 py-2 font-sans text-xs font-medium tracking-wide text-ivory shadow-xl"
          >
            ✓ {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= HERO EDITORIAL HD DE ALTO CONTRASTE ================= */}
      <header
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-olive-deep px-5 py-16 text-center text-ivory"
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
          <div className="absolute inset-0 bg-gradient-to-b from-[#0E1B14]/75 via-[#13251B]/62 to-[#0F1D15]/90" />
        </motion.div>

        <div
          className="pointer-events-none absolute inset-4 z-10 rounded-[1.75rem] border border-gold-light/30 sm:inset-7"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-2"
        >
          <ChristianCross className="h-7 w-5 text-gold-light drop-shadow" />

          <p className="mt-4 font-sans text-[10px] font-semibold uppercase tracking-[0.34em] text-gold-pale sm:text-xs">
            {WEDDING_CONFIG.couple.tagline}
          </p>

          <p className="mt-2 font-serif text-lg italic text-ivory/90 sm:text-xl">
            Nos unimos en santo matrimonio
          </p>

          <h1 className="gold-luminous mt-3 px-2 font-script text-[4.8rem] leading-[1.02] sm:text-[6.5rem]">
            {WEDDING_CONFIG.couple.display}
          </h1>

          {/* Engraved High-Contrast Date Bar */}
          <div className="mt-6 flex items-center gap-4 rounded-full border border-gold-light/45 bg-olive-deep/60 px-6 py-2.5 backdrop-blur-md">
            <span className="font-display text-[11px] font-medium uppercase tracking-[0.24em] text-ivory sm:text-xs">
              {WEDDING_CONFIG.date.dayLabel}
            </span>
            <span className="h-4 w-[1px] bg-gold-light/60" />
            <span className="font-display text-2xl font-semibold tracking-[0.12em] text-gold-light sm:text-3xl">
              {WEDDING_CONFIG.date.dayNumber}
            </span>
            <span className="h-4 w-[1px] bg-gold-light/60" />
            <span className="font-display text-[11px] font-medium uppercase tracking-[0.24em] text-ivory sm:text-xs">
              {WEDDING_CONFIG.date.month} · {WEDDING_CONFIG.date.year}
            </span>
          </div>

          <blockquote className="mt-7 max-w-md font-serif text-lg italic leading-relaxed text-ivory/95 drop-shadow-sm sm:text-xl">
            {WEDDING_CONFIG.verses.hero.text}
          </blockquote>
          <cite className="mt-2 font-display text-[11px] font-semibold not-italic uppercase tracking-[0.28em] text-gold-light">
            — {WEDDING_CONFIG.verses.hero.ref} —
          </cite>

          {/* Personalized Pass Card if URL includes ?invitado=... */}
          {urlParams.name && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mt-7 w-full max-w-sm rounded-2xl border border-gold-light/50 bg-olive-deep/75 px-6 py-4 backdrop-blur-md"
            >
              <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.28em] text-gold-light">
                Pase reservado para
              </p>
              <p className="mt-1 font-serif text-2xl font-medium italic text-ivory">
                {urlParams.name}
              </p>
              {urlParams.passes && (
                <p className="mt-0.5 font-sans text-[11px] uppercase tracking-[0.2em] text-gold-pale/90">
                  {urlParams.passes}{' '}
                  {Number(urlParams.passes) === 1 ? 'lugar reservado' : 'lugares reservados'}
                </p>
              )}
            </motion.div>
          )}
        </motion.div>

        <motion.a
          href="#accesos"
          aria-label="Desplazar hacia abajo"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 mt-10 flex flex-col items-center gap-1 text-gold-pale/85 transition hover:text-gold-light"
        >
          <span className="font-sans text-[9px] font-medium uppercase tracking-[0.28em]">
            Descubrir
          </span>
          <ChevronDown className="h-4 w-4" />
        </motion.a>
      </header>

      {/* ================= BLOQUE 1: ACCESOS RÁPIDOS (SOLO AQUÍ DEBAJO DE PORTADA) + VINILO + PADRES ================= */}
      <div className="relative z-20 mx-auto max-w-3xl space-y-14 px-4 py-10 sm:px-6 sm:py-14">
        <div id="accesos" className="scroll-mt-6">
          <QuickAccessStrip />
        </div>

        <div id="vinilo" className="scroll-mt-8">
          <VinylShowcase
            tracks={WEDDING_CONFIG.tracks}
            trackIndex={trackIndex}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            onToggle={toggleMusic}
            onRestart={restartMusic}
            onSeek={seekMusic}
            onSelectTrack={handleSelectTrack}
          />
        </div>

        {/* ================= BENDICIÓN DENTRO DEL MARCO FLORAL + PADRES Y PADRINOS ================= */}
        <motion.section
          id="padres"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="editorial-card scroll-mt-8 overflow-hidden rounded-[2rem] p-5 text-center sm:p-10"
        >
          <CornerFiligree position="tl" />
          <CornerFiligree position="tr" />
          <CornerFiligree position="bl" />
          <CornerFiligree position="br" />

          {/* Floral Wreath Frame WITH Sacred Verse INSIDE + subtle ivory radial halo for razor-sharp readability */}
          <div className="relative mx-auto max-w-md overflow-hidden rounded-[1.5rem] border border-gold/30 shadow-sm">
            <img
              src={WEDDING_CONFIG.media.oliveFrame}
              alt="Marco floral de rosas blancas y ramas de olivo"
              className="h-auto w-full object-cover"
              loading="lazy"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(252,249,243,0.88) 0%, rgba(252,249,243,0.65) 52%, rgba(252,249,243,0.0) 82%)',
              }}
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-10 py-12 text-center sm:px-14">
              <ChristianCross className="h-5 w-4 text-gold-dark" />
              <p className="mt-2 font-sans text-[9px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
                Gratitud y Honor
              </p>
              <h2 className="mt-2 font-display text-lg font-semibold uppercase leading-snug tracking-[0.12em] text-olive-deep sm:text-xl">
                Con la bendición de nuestros padres
              </h2>
              <p className="mt-3 font-serif text-base font-medium italic leading-relaxed text-olive-deep sm:text-lg">
                {WEDDING_CONFIG.verses.family.text}
              </p>
              <span className="mt-2 font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
                {WEDDING_CONFIG.verses.family.ref}
              </span>
            </div>
          </div>

          <BotanicalDivider />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-gold/30 bg-cream/75 px-5 py-6">
              <span className="inline-block rounded-full bg-olive-deep px-3 py-1 font-sans text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                {WEDDING_CONFIG.parents.groom.label}
              </span>
              <p className="mt-4 font-serif text-xl font-semibold text-olive-deep">
                {WEDDING_CONFIG.parents.groom.father}
              </p>
              <p className="my-1 font-script text-3xl text-gold-dark">&amp;</p>
              <p className="font-serif text-xl font-semibold text-olive-deep">
                {WEDDING_CONFIG.parents.groom.mother}
              </p>
            </div>

            <div className="rounded-2xl border border-gold/30 bg-cream/75 px-5 py-6">
              <span className="inline-block rounded-full bg-olive-deep px-3 py-1 font-sans text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                {WEDDING_CONFIG.parents.bride.label}
              </span>
              <p className="mt-4 font-serif text-xl font-semibold text-olive-deep">
                {WEDDING_CONFIG.parents.bride.father}
              </p>
              <p className="my-1 font-script text-3xl text-gold-dark">&amp;</p>
              <p className="font-serif text-xl font-semibold text-olive-deep">
                {WEDDING_CONFIG.parents.bride.mother}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-dark">
              Nuestros Padrinos
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WEDDING_CONFIG.godparents.map((gp) => (
                <div
                  key={gp.role}
                  className="rounded-2xl border border-gold/25 bg-ivory px-5 py-5 shadow-sm"
                >
                  <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                    {gp.role}
                  </p>
                  <p className="mt-2 font-serif text-lg font-medium leading-snug text-olive-deep">
                    {gp.names}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>

      {/* ================= BLOQUE 2: BANDA REAL OLIVO OSCURO (CUENTA REGRESIVA + CALENDARIO HD) ================= */}
      <div id="fecha" className="scroll-mt-4">
        <CountdownBand />
      </div>

      {/* ================= BLOQUE 3: UBICACIONES, PACTO, ITINERARIO, REGALOS, ORACIONES, RSVP Y DESPEDIDA ================= */}
      <main className="relative z-20 mx-auto max-w-3xl space-y-14 px-4 py-14 sm:px-6">
        {/* ================= CEREMONIA & RECEPCIÓN ================= */}
        <motion.section
          id="ubicacion"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="scroll-mt-8 space-y-8"
        >
          <div className="text-center">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-dark">
              ¿Cuándo y Dónde?
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-olive-deep sm:text-3xl">
              Ceremonia &amp; Recepción
            </h2>
            <BotanicalDivider />
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {[
              { key: 'ceremony', ...WEDDING_CONFIG.venues.ceremony },
              { key: 'reception', ...WEDDING_CONFIG.venues.reception },
            ].map((venue) => (
              <article
                key={venue.key}
                className="editorial-card flex flex-col overflow-hidden rounded-[2rem]"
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
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-olive-deep px-4 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                    <Clock className="h-3 w-3" />
                    {venue.time}
                  </span>

                  <h3 className="mt-3 font-display text-base font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    {venue.title}
                  </h3>

                  <p className="mt-1.5 font-serif text-2xl font-semibold text-olive-deep">
                    {venue.place}
                  </p>
                  <p className="mt-1 font-serif text-base font-medium text-olive/85">
                    {venue.address}
                  </p>
                  <p className="mt-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-olive/60">
                    {venue.reference}
                  </p>

                  <div className="mt-6 flex w-full flex-col gap-2.5 sm:flex-row sm:justify-center">
                    <a
                      href={venue.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-olive-deep px-6 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory shadow-sm transition hover:bg-olive"
                    >
                      <MapPin className="h-3.5 w-3.5 text-gold-light" />
                      Ver en Maps
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(venue.key, `${venue.place}, ${venue.address}`, 'Dirección')
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/50 bg-cream px-4 py-3 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-olive-deep transition hover:bg-parchment"
                    >
                      {copiedKey === venue.key ? (
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-gold-dark" />
                      )}
                      {copiedKey === venue.key ? 'Copiada' : 'Copiar'}
                    </button>
                  </div>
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
          className="relative overflow-hidden rounded-[2rem] border border-gold/45 shadow-editorial"
        >
          <img
            src={WEDDING_CONFIG.media.ringsBanner}
            alt="Aros de matrimonio dorados"
            className="h-72 w-full object-cover sm:h-80"
            loading="lazy"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-black/65 via-black/45 to-black/75 px-6 text-center">
            <Sparkles className="h-5 w-5 text-gold-light" />
            <blockquote className="mt-3 max-w-lg font-serif text-xl italic leading-relaxed text-ivory drop-shadow sm:text-2xl">
              {WEDDING_CONFIG.verses.covenant.text}
            </blockquote>
            <cite className="mt-3 font-display text-[11px] font-semibold not-italic uppercase tracking-[0.28em] text-gold-light">
              {WEDDING_CONFIG.verses.covenant.ref}
            </cite>
          </div>
        </motion.section>

        {/* ================= ITINERARIO ANIMADO ================= */}
        <div id="itinerario" className="scroll-mt-8">
          <TimelineSection />
        </div>

        {/* ================= GALERÍA EDITORIAL DE LOS NOVIOS ================= */}
        <PhotoGallerySection />

        {/* ================= MESA DE REGALOS CON ACUARELA HD ================= */}
        <motion.section
          id="regalos"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="editorial-card scroll-mt-8 overflow-hidden rounded-[2rem]"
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
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-dark">
              Muestra de Cariño
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-olive-deep sm:text-3xl">
              Mesa de Regalos
            </h2>
            <p className="mx-auto mt-3 max-w-md font-serif text-lg italic leading-relaxed text-olive-deep/85">
              {WEDDING_CONFIG.gifts.intro}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
              <div className="rounded-2xl border border-gold/35 bg-cream/80 p-5">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  {WEDDING_CONFIG.gifts.bank.name}
                </p>
                {WEDDING_CONFIG.gifts.bank.holder && (
                  <p className="mt-1 font-serif text-sm italic text-olive-deep/85">
                    Titular: {WEDDING_CONFIG.gifts.bank.holder}
                  </p>
                )}

                <div className="mt-3 flex items-center justify-between gap-2">
                  <div>
                    <span className="block font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-olive/65">
                      N° de Cuenta
                    </span>
                    <span className="font-mono text-sm font-bold text-olive-deep">
                      {WEDDING_CONFIG.gifts.bank.account}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('bcp', WEDDING_CONFIG.gifts.bank.account, 'Cuenta BCP')
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-olive-deep px-3.5 py-1.5 font-sans text-[10px] font-semibold text-ivory transition hover:bg-olive"
                  >
                    {copiedKey === 'bcp' ? (
                      <Check className="h-3 w-3 text-gold-light" />
                    ) : (
                      <Copy className="h-3 w-3 text-gold-light" />
                    )}
                    {copiedKey === 'bcp' ? 'Copiado' : 'Copiar'}
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-gold/20 pt-3">
                  <div>
                    <span className="block font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-olive/65">
                      CCI Interbancario
                    </span>
                    <span className="font-mono text-xs font-bold text-olive-deep">
                      {WEDDING_CONFIG.gifts.bank.cci}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('cci', WEDDING_CONFIG.gifts.bank.cci, 'CCI')}
                    className="inline-flex items-center gap-1 rounded-full bg-olive-deep px-3.5 py-1.5 font-sans text-[10px] font-semibold text-ivory transition hover:bg-olive"
                  >
                    {copiedKey === 'cci' ? (
                      <Check className="h-3 w-3 text-gold-light" />
                    ) : (
                      <Copy className="h-3 w-3 text-gold-light" />
                    )}
                    {copiedKey === 'cci' ? 'Copiado' : 'Copiar'}
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-gold/35 bg-cream/80 p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                        Yape
                      </p>
                      <p className="mt-1 font-mono text-base font-bold text-olive-deep">
                        {WEDDING_CONFIG.gifts.yape.display}
                      </p>
                      <p className="font-serif text-sm italic text-olive-deep/80">
                        {WEDDING_CONFIG.gifts.yape.holder}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('yape', WEDDING_CONFIG.gifts.yape.number, 'Yape')}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-olive-deep px-3.5 py-1.5 font-sans text-[10px] font-semibold text-ivory transition hover:bg-olive"
                    >
                      {copiedKey === 'yape' ? (
                        <Check className="h-3 w-3 text-gold-light" />
                      ) : (
                        <Copy className="h-3 w-3 text-gold-light" />
                      )}
                      {copiedKey === 'yape' ? 'Copiado' : 'Copiar'}
                    </button>
                  </div>

                  {WEDDING_CONFIG.gifts.yape.qr && (
                    <div className="mt-4 flex flex-col items-center">
                      <div className="overflow-hidden rounded-xl border border-gold/55 bg-white p-1.5 shadow-sm">
                        <img
                          src={WEDDING_CONFIG.gifts.yape.qr}
                          alt={`QR Yape de ${WEDDING_CONFIG.gifts.yape.holder}`}
                          loading="lazy"
                          className="h-44 w-auto rounded-lg object-contain"
                        />
                      </div>
                      <a
                        href={WEDDING_CONFIG.gifts.yape.qr}
                        download="Yape-Boda-Sam-y-Edita.jpg"
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-ivory px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-olive-deep transition hover:bg-parchment"
                      >
                        <Download className="h-3 w-3 text-gold-dark" />
                        Guardar QR
                      </a>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-gold/20 pt-3">
                  <div>
                    <p className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
                      <Gift className="h-3.5 w-3.5" />
                      {WEDDING_CONFIG.gifts.physical.label}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-olive-deep">
                      {WEDDING_CONFIG.gifts.physical.address}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('addr', WEDDING_CONFIG.gifts.physical.address, 'Dirección')
                    }
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/45 bg-ivory px-3 py-1.5 font-sans text-[10px] font-semibold text-olive-deep transition hover:bg-parchment"
                  >
                    {copiedKey === 'addr' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedKey === 'addr' ? 'Copiado' : 'Copiar'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ================= CELEBRACIÓN SOLO ADULTOS ================= */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="editorial-card relative rounded-[2rem] px-6 py-9 text-center sm:px-10"
        >
          <CornerFiligree position="tl" />
          <CornerFiligree position="br" />
          <Heart className="mx-auto h-5 w-5 text-gold-dark" />
          <p className="mt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-dark">
            Nota Especial
          </p>
          <p className="mx-auto mt-3 max-w-lg font-serif text-xl italic leading-relaxed text-olive-deep">
            {WEDDING_CONFIG.adultsOnly}
          </p>
        </motion.section>

        {/* ================= MURO DE ORACIONES Y BENDICIONES ================= */}
        <PrayerWallSection />

        {/* ================= CONFIRMAR ASISTENCIA (RSVP WHATSAPP) ================= */}
        <motion.section
          id="asistencia"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="editorial-card scroll-mt-8 relative rounded-[2rem] p-6 sm:p-10"
        >
          <CornerFiligree position="tl" />
          <CornerFiligree position="tr" />
          <CornerFiligree position="bl" />
          <CornerFiligree position="br" />

          <div className="text-center">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-dark">
              Acompáñanos
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-olive-deep sm:text-3xl">
              Confirmar Asistencia
            </h2>
            <p className="mt-2 font-serif text-lg italic text-olive-deep/80">
              Por favor, confírmanos tu presencia para preparar todo con mucho cariño.
            </p>
            <div className="mx-auto mt-5 max-w-xs border-y border-gold/40 py-2.5 text-center">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
                Fecha límite de confirmación
              </p>
              <p className="mt-0.5 font-serif text-lg font-semibold italic text-olive-deep">
                15 de enero de 2027
              </p>
            </div>
          </div>

          <form onSubmit={handleRsvpSubmit} className="mx-auto mt-7 max-w-md space-y-4">
            <div>
              <label className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-olive-deep/80">
                Tu nombre completo
              </label>
              <input
                type="text"
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder="Ej. María Fernanda López"
                className="mt-1.5 w-full rounded-xl border border-gold/45 bg-ivory px-4 py-3 font-serif text-lg text-olive-deep outline-none transition focus:border-olive-deep"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRsvpStatus('si')}
                className={`rounded-xl border px-3 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                  rsvpStatus === 'si'
                    ? 'border-olive-deep bg-olive-deep text-gold-light shadow-sm'
                    : 'border-gold/40 bg-cream text-olive-deep hover:border-gold'
                }`}
              >
                Sí, asistiré
              </button>
              <button
                type="button"
                onClick={() => setRsvpStatus('no')}
                className={`rounded-xl border px-3 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                  rsvpStatus === 'no'
                    ? 'border-olive-deep bg-olive-deep text-gold-light shadow-sm'
                    : 'border-gold/40 bg-cream text-olive-deep hover:border-gold'
                }`}
              >
                No podré asistir
              </button>
            </div>

            {rsvpStatus === 'si' && assignedPasses > 0 && (
              <div className="rounded-xl border border-gold/45 bg-ivory px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-olive-deep/80">
                      <Users className="h-3.5 w-3.5 text-gold-dark" />
                      {assignedPasses === 1 ? 'Pase asignado' : `Pases confirmados (máx. ${assignedPasses})`}
                    </span>
                    {assignedPasses > 1 && (
                      <p className="mt-0.5 font-serif text-xs italic text-olive-deep/65">
                        Puedes reducir la cantidad si alguien no podrá acompañarte.
                      </p>
                    )}
                  </div>

                  {assignedPasses === 1 ? (
                    <span className="shrink-0 rounded-full border border-gold/55 bg-cream px-3 py-1 font-display text-xs font-semibold text-olive-deep">
                      1 pase
                    </span>
                  ) : (
                    <div className="flex shrink-0 items-center gap-2.5">
                      <button
                        type="button"
                        disabled={rsvpCount <= 1}
                        onClick={() => setRsvpCount((c) => Math.max(1, c - 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/60 bg-cream text-olive-deep transition hover:bg-gold-light/40 disabled:cursor-not-allowed disabled:opacity-35"
                        aria-label="Reducir pases"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center font-display text-base font-bold text-olive-deep">
                        {rsvpCount}
                      </span>
                      <button
                        type="button"
                        disabled={rsvpCount >= assignedPasses}
                        onClick={() => setRsvpCount((c) => Math.min(assignedPasses, c + 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/60 bg-cream text-olive-deep transition hover:bg-gold-light/40 disabled:cursor-not-allowed disabled:opacity-35"
                        aria-label="Aumentar hasta el tope asignado"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div>
              <label className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-olive-deep/80">
                Mensaje o bendición para los novios (opcional)
              </label>
              <textarea
                rows={3}
                value={rsvpNote}
                onChange={(e) => setRsvpNote(e.target.value)}
                placeholder="Escribe unas palabras de bendición para Sam y Edita..."
                className="mt-1.5 w-full resize-none rounded-xl border border-gold/45 bg-ivory px-4 py-3 font-serif text-base text-olive-deep outline-none transition focus:border-olive-deep"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-olive-deep via-olive to-olive-deep px-6 py-4 font-display text-xs font-semibold uppercase tracking-[0.22em] text-ivory shadow-editorial transition hover:brightness-110 active:scale-[0.99]"
            >
              <Send className="h-4 w-4 text-gold-light" />
              Enviar confirmación por WhatsApp
            </button>
          </form>
        </motion.section>

        {/* ================= MENSAJE FINAL DE DESPEDIDA Y BENDICIÓN ================= */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="editorial-card relative rounded-[2rem] px-6 py-11 text-center sm:px-12"
        >
          <CornerFiligree position="tl" />
          <CornerFiligree position="tr" />
          <CornerFiligree position="bl" />
          <CornerFiligree position="br" />

          <ChristianCross className="mx-auto h-6 w-5 text-gold-dark" />
          <p className="mt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-dark">
            Hasta el Gran Día
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold uppercase tracking-[0.14em] text-olive-deep sm:text-2xl">
            Gracias por ser parte de nuestra historia
          </h2>

          <p className="mx-auto mt-4 max-w-md font-serif text-lg leading-relaxed text-olive-deep/90 sm:text-xl">
            Nuestra mayor alegría será compartir este día bendecido junto a las personas que Dios puso en nuestro camino. Llevamos en el corazón cada oración y cada muestra de cariño para nuestro nuevo hogar.
          </p>

          <BotanicalDivider />

          <blockquote className="mx-auto max-w-md font-serif text-base italic leading-relaxed text-olive/85 sm:text-lg">
            «Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia.»
          </blockquote>
          <cite className="mt-1.5 block font-display text-[10px] font-semibold not-italic uppercase tracking-[0.26em] text-gold-dark">
            — Números 6:24–25 —
          </cite>

          <p className="mt-7 font-serif text-base italic text-olive/80">Con todo nuestro amor,</p>
          <p className="mt-1 font-script text-5xl text-olive-deep">
            {WEDDING_CONFIG.couple.display}
          </p>
          <span className="mt-3 inline-block rounded-full border border-gold/45 bg-cream px-5 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
            ¡Los esperamos!
          </span>
        </motion.section>
      </main>

      {/* ================= FOOTER CRISTIANO & CRÉDITO PEQUEÑO CYP ================= */}
      <footer className="velvet-olive relative z-20 px-4 pb-20 pt-12 text-center text-ivory">
        <ChristianCross className="mx-auto h-5 w-4 text-gold-light/85" />
        <p className="gold-luminous mt-3 font-script text-5xl">{WEDDING_CONFIG.couple.display}</p>
        <p className="mt-1 font-display text-[11px] uppercase tracking-[0.3em] text-gold-pale/85">
          06 · 02 · 2027
        </p>

        {/* Pequeñito y discreto crédito CyP Invitaciones */}
        <div className="mt-8 flex flex-col items-center gap-1.5 text-[10px] tracking-[0.12em] text-ivory/55">
          <a
            href={WEDDING_CONFIG.branding.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-gold-light"
          >
            {WEDDING_CONFIG.branding.label}
          </a>
          <div className="flex items-center gap-2.5 text-[9.5px] text-ivory/50">
            <a
              href={WEDDING_CONFIG.branding.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-gold-light/40 underline-offset-2 transition hover:text-ivory"
            >
              Pedir uno igual
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={WEDDING_CONFIG.branding.catalogUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-gold-light/40 underline-offset-2 transition hover:text-ivory"
            >
              Ver modelos
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
