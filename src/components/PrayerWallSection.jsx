import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Send } from 'lucide-react'
import { WEDDING_CONFIG } from '../config/weddingConfig'
import { BotanicalDivider, CornerFiligree } from './SectionOrnament'

const BLESSING_PRESETS = [
  'Que Dios sea siempre el centro de su hogar y llene cada día de paz, amor y sabiduría.',
  '«Cordón de tres dobleces no se rompe pronto.» Oro para que Cristo guíe siempre su matrimonio.',
  '«Jehová los bendiga y los guarde.» ¡Muchas felicidades en este nuevo capítulo, Sam y Edita!',
]

export default function PrayerWallSection() {
  const [sender, setSender] = useState('')
  const [prayer, setPrayer] = useState(BLESSING_PRESETS[0])

  const handleSendPrayer = (e) => {
    e.preventDefault()
    const from = sender.trim() ? `De parte de *${sender.trim()}*:\n` : ''
    const text = `🤍 Oración y bendición para Sam & Edita:\n${from}«${prayer.trim()}»`
    window.open(
      `https://wa.me/${WEDDING_CONFIG.rsvp.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <motion.section
      id="oraciones"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75 }}
      className="editorial-card scroll-mt-8 relative rounded-[2rem] p-6 text-center sm:p-10"
    >
      <CornerFiligree position="tl" />
      <CornerFiligree position="tr" />
      <CornerFiligree position="bl" />
      <CornerFiligree position="br" />

      <BookOpen className="mx-auto h-5 w-5 text-gold-dark" />
      <p className="mt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-dark">
        Un Detalle Espiritual
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-olive-deep sm:text-3xl">
        Envía una Oración
      </h2>
      <p className="mx-auto mt-2 max-w-md font-serif text-lg italic text-olive-deep/85">
        Si deseas dedicarnos una oración o versículo de bendición para nuestro nuevo hogar, puedes elegir uno o escribir el tuyo.
      </p>

      <BotanicalDivider />

      <div className="mx-auto flex max-w-lg flex-wrap justify-center gap-2">
        {BLESSING_PRESETS.map((preset, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setPrayer(preset)}
            className={`rounded-full border px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] transition ${
              prayer === preset
                ? 'border-olive-deep bg-olive-deep text-gold-light'
                : 'border-gold/35 bg-cream text-olive-deep hover:border-gold'
            }`}
          >
            Bendición {idx + 1}
          </button>
        ))}
      </div>

      <form onSubmit={handleSendPrayer} className="mx-auto mt-5 max-w-md space-y-3.5 text-left">
        <input
          type="text"
          value={sender}
          onChange={(e) => setSender(e.target.value)}
          placeholder="Tu nombre o familia (opcional)"
          className="w-full rounded-xl border border-gold/40 bg-ivory px-4 py-2.5 font-serif text-base text-olive-deep outline-none transition focus:border-olive-deep"
        />
        <textarea
          rows={3}
          required
          value={prayer}
          onChange={(e) => setPrayer(e.target.value)}
          className="w-full resize-none rounded-xl border border-gold/40 bg-ivory px-4 py-3 font-serif text-base italic text-olive-deep outline-none transition focus:border-olive-deep"
        />
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full border border-gold/60 bg-cream px-6 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-olive-deep transition hover:bg-olive-deep hover:text-ivory"
        >
          <Send className="h-3.5 w-3.5 text-gold-dark" />
          Enviar bendición a los novios
        </button>
      </form>
    </motion.section>
  )
}
