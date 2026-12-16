import React, { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MailOpen, Sparkles } from 'lucide-react'
import { WEDDING_CONFIG } from '../config/weddingConfig'

export default function EnvelopeGate({ guestName, guestPasses, onOpened, onStartMusic }) {
  const [stage, setStage] = useState('idle') // 'idle' | 'playing' | 'exiting'
  const videoRef = useRef(null)
  const triggeredExitRef = useRef(false)

  const finishOpening = () => {
    if (triggeredExitRef.current) return
    triggeredExitRef.current = true
    setStage('exiting')
    setTimeout(() => {
      onOpened()
    }, 650)
  }

  const handleOpenClick = () => {
    onStartMusic()
    setStage('playing')
    const vid = videoRef.current
    if (vid) {
      vid.currentTime = 0
      const p = vid.play()
      if (p && typeof p.catch === 'function') {
        p.catch(() => finishOpening())
      }
    } else {
      finishOpening()
    }
  }

  const handleTimeUpdate = () => {
    const vid = videoRef.current
    if (!vid || !vid.duration) return
    if (vid.duration - vid.currentTime <= 0.65) {
      finishOpening()
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        key="envelope-gate"
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === 'exiting' ? 0 : 1 }}
        transition={{ duration: 0.65, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-olive-deep"
      >
        {/* HD Poster / Video Layer */}
        <div className="relative h-full w-full max-w-[540px] overflow-hidden bg-olive-deep shadow-2xl">
          <img
            src={WEDDING_CONFIG.media.envelopePoster}
            alt="Sobre de invitación de boda Sam y Edita"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              stage === 'playing' || stage === 'exiting' ? 'opacity-0' : 'opacity-100'
            }`}
          />

          <video
            ref={videoRef}
            src={WEDDING_CONFIG.media.envelopeVideo}
            poster={WEDDING_CONFIG.media.envelopePoster}
            playsInline
            muted
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={finishOpening}
            onError={finishOpening}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              stage === 'idle' ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {/* Subtle luxury gradient for legibility */}
          {stage === 'idle' && (
            <div className="absolute inset-0 bg-gradient-to-t from-olive-deep/85 via-olive-deep/20 to-olive-deep/45" />
          )}

          {/* Idle Overlay UI */}
          {stage === 'idle' && (
            <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-12 text-center">
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="flex flex-col items-center"
              >
                <span className="font-sans text-[10px] uppercase tracking-[0.32em] text-gold-light/90">
                  {WEDDING_CONFIG.couple.tagline}
                </span>
                {guestName && (
                  <div className="mt-4 rounded-full border border-gold/45 bg-olive-deep/65 px-5 py-2 backdrop-blur-md">
                    <p className="font-sans text-[9px] uppercase tracking-[0.25em] text-gold-light/85">
                      Invitación especial para
                    </p>
                    <p className="mt-0.5 font-serif text-lg italic text-ivory">
                      {guestName}
                      {guestPasses ? ` · ${guestPasses} ${Number(guestPasses) === 1 ? 'pase' : 'pases'}` : ''}
                    </p>
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-col items-center gap-4"
              >
                <p className="font-serif text-sm italic tracking-wide text-ivory/90">
                  Tienes una invitación muy especial
                </p>

                <button
                  type="button"
                  onClick={handleOpenClick}
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-gold-light/70 bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-8 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.26em] text-ivory shadow-gold transition hover:scale-[1.03] active:scale-[0.98]"
                >
                  <MailOpen className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                  <span>Abrir Invitación</span>
                  <Sparkles className="h-3.5 w-3.5 opacity-80" />
                </button>

                <span className="font-sans text-[10px] tracking-[0.22em] text-ivory/70">
                  TOCA PARA ABRIR CON MÚSICA
                </span>
              </motion.div>
            </div>
          )}

          {/* Skip button while video plays */}
          {stage === 'playing' && (
            <button
              type="button"
              onClick={finishOpening}
              className="absolute right-4 top-5 z-20 rounded-full border border-ivory/35 bg-olive-deep/65 px-4 py-1.5 font-sans text-[10px] uppercase tracking-[0.22em] text-ivory backdrop-blur-md transition hover:bg-olive-deep/90"
            >
              Saltar →
            </button>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
