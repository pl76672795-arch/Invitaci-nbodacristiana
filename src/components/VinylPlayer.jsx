import React from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw, SkipBack, SkipForward, Music2 } from 'lucide-react'
import { CornerFiligree } from './SectionOrnament'

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export function VinylShowcase({
  tracks,
  trackIndex,
  isPlaying,
  currentTime,
  duration,
  onToggle,
  onRestart,
  onSelectTrack,
}) {
  const currentTrack = tracks[trackIndex] || tracks[0]
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  const handlePrev = () => onSelectTrack((trackIndex - 1 + tracks.length) % tracks.length)
  const handleNext = () => onSelectTrack((trackIndex + 1) % tracks.length)

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="editorial-card relative overflow-hidden rounded-[2rem] px-6 py-9 text-center sm:px-10 sm:py-11"
    >
      <CornerFiligree position="tl" />
      <CornerFiligree position="tr" />
      <CornerFiligree position="bl" />
      <CornerFiligree position="br" />

      <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-dark">
        <Music2 className="h-3.5 w-3.5" />
        Nuestra Melodía
      </span>

      <h2 className="mt-2 font-display text-xl font-semibold uppercase tracking-[0.14em] text-olive-deep sm:text-2xl">
        Escucha nuestras canciones
      </h2>
      <p className="mt-1 font-serif text-lg italic text-olive/85">
        «{currentTrack.title}»
      </p>
      <p className="font-sans text-[9.5px] uppercase tracking-[0.22em] text-gold-dark/90">
        {currentTrack.subtitle}
      </p>

      {/* 3D Turntable + Vinyl Disc + Animated Tonearm */}
      <div className="relative mx-auto mt-7 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
        <motion.div
          animate={{
            scale: isPlaying ? [1, 1.07, 1] : 1,
            opacity: isPlaying ? [0.35, 0.62, 0.35] : 0.15,
          }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-2 rounded-full bg-gold/30 blur-2xl"
        />

        <div
          onClick={onToggle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle()}
          aria-label={isPlaying ? 'Pausar vinilo' : 'Reproducir vinilo'}
          className={`vinyl-disc relative flex h-52 w-52 cursor-pointer items-center justify-center rounded-full sm:h-60 sm:w-60 ${
            isPlaying ? 'animate-vinyl' : 'animate-vinyl-paused'
          }`}
        >
          <div className="vinyl-sheen pointer-events-none absolute inset-0 rounded-full" />
          <div className="pointer-events-none absolute inset-3 rounded-full border border-gold-light/20" />
          <div className="pointer-events-none absolute inset-8 rounded-full border border-gold-light/12" />

          <div className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-gold bg-gradient-to-br from-ivory via-cream to-gold-pale shadow-inner sm:h-24 sm:w-24">
            <span className="font-display text-[8px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              06 · 02 · 27
            </span>
            <span className="font-script text-2xl leading-none text-olive-deep sm:text-3xl">
              S &amp; E
            </span>
            <span className="mt-0.5 font-sans text-[7px] uppercase tracking-[0.2em] text-olive/70">
              Lado {trackIndex === 0 ? 'A' : 'B'}
            </span>
            <span className="absolute h-2.5 w-2.5 rounded-full border border-gold-dark/70 bg-olive-deep shadow-inner" />
          </div>
        </div>

        {/* Pivoting Golden Tonearm */}
        <motion.div
          animate={{ rotate: isPlaying ? 21 : -4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'top center' }}
          className="pointer-events-none absolute -right-2 top-3 z-20 flex flex-col items-center"
          aria-hidden="true"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-light/80 bg-gradient-to-br from-gold-light via-gold to-gold-dark shadow-md">
            <div className="h-3 w-3 rounded-full bg-olive-deep" />
          </div>
          <div className="-mt-1 h-24 w-1.5 rounded-full bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow" />
          <div className="-mt-1 h-5 w-3.5 rotate-12 rounded-sm border border-gold-light/70 bg-olive-deep shadow" />
        </motion.div>
      </div>

      {/* Track Switcher Pills */}
      <div className="mx-auto mt-6 flex max-w-sm flex-wrap items-center justify-center gap-2">
        {tracks.map((tr, idx) => (
          <button
            key={tr.id}
            type="button"
            onClick={() => onSelectTrack(idx)}
            className={`rounded-full border px-3.5 py-1.5 font-sans text-[10px] font-semibold tracking-[0.08em] transition ${
              idx === trackIndex
                ? 'border-olive-deep bg-olive-deep text-gold-light shadow-sm'
                : 'border-gold/35 bg-cream text-olive-deep hover:border-gold'
            }`}
          >
            {idx + 1}. {tr.title}
          </button>
        ))}
      </div>

      {/* Read-only song progress */}
      <div className="mx-auto mt-5 max-w-xs">
        <div
          role="progressbar"
          aria-label="Progreso de la canción"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          className="h-1.5 w-full overflow-hidden rounded-full bg-parchment"
        >
          <motion.div
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="h-full rounded-full bg-gold-dark"
          />
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[10px] text-olive/70">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Transport Controls */}
      <div className="mt-5 flex items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Canción anterior"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-cream text-olive-deep transition hover:border-gold hover:bg-parchment active:scale-95"
        >
          <SkipBack className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onToggle}
          className="inline-flex items-center gap-2.5 rounded-full bg-olive-deep px-7 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory shadow-editorial transition hover:bg-olive active:scale-95"
        >
          {isPlaying ? (
            <>
              <Pause className="h-4 w-4 text-gold-light" />
              Pausar
            </>
          ) : (
            <>
              <Play className="h-4 w-4 fill-gold-light text-gold-light" />
              Reproducir
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Siguiente canción"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-cream text-olive-deep transition hover:border-gold hover:bg-parchment active:scale-95"
        >
          <SkipForward className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onRestart}
          aria-label="Reiniciar canción"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-cream text-olive-deep transition hover:border-gold hover:bg-parchment active:scale-95"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.section>
  )
}

export function FloatingMiniVinyl({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.45 }}
      aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold/80 bg-olive-deep p-0.5 shadow-xl transition hover:scale-105 active:scale-95"
    >
      <div
        className={`vinyl-disc relative flex h-full w-full items-center justify-center rounded-full ${
          isPlaying ? 'animate-vinyl' : 'animate-vinyl-paused'
        }`}
      >
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold-light text-olive-deep">
          {isPlaying ? (
            <Pause className="h-2.5 w-2.5 fill-current" />
          ) : (
            <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
          )}
        </span>
      </div>
    </motion.button>
  )
}
