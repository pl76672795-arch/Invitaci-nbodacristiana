import React from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { WEDDING_CONFIG } from '../config/weddingConfig'

export default function AudioPlayer({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
      className="fixed bottom-5 right-4 z-40 flex items-center gap-2.5 rounded-full border border-gold/40 bg-olive/90 px-3.5 py-2 text-ivory shadow-editorial backdrop-blur-md transition hover:bg-olive-deep active:scale-95"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold/20 text-gold-light">
        {isPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
      </span>

      <div className="flex flex-col items-start pr-1 text-left">
        <span className="font-sans text-[9px] uppercase tracking-[0.22em] text-gold-light/80">
          {isPlaying ? 'Sonando' : 'Música'}
        </span>
        <span className="font-serif text-xs italic leading-tight text-ivory">
          {WEDDING_CONFIG.media.musicTitle}
        </span>
      </div>

      {isPlaying && (
        <span className="flex h-3.5 items-end gap-[2px] pr-0.5" aria-hidden="true">
          <span className="sound-bar h-full w-[2px] rounded-full bg-gold-light" style={{ animationDelay: '0ms' }} />
          <span className="sound-bar h-full w-[2px] rounded-full bg-gold-light" style={{ animationDelay: '220ms' }} />
          <span className="sound-bar h-full w-[2px] rounded-full bg-gold-light" style={{ animationDelay: '440ms' }} />
        </span>
      )}
    </motion.button>
  )
}
