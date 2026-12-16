import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarPlus, Download } from 'lucide-react'
import { WEDDING_CONFIG } from '../config/weddingConfig'
import { BotanicalDivider } from './SectionOrnament'

function useCountdown(targetIso) {
  const compute = () => {
    const diff = Math.max(0, new Date(targetIso).getTime() - Date.now())
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }
  const [timeLeft, setTimeLeft] = useState(compute)
  useEffect(() => {
    const id = setInterval(() => setTimeLeft(compute()), 1000)
    return () => clearInterval(id)
  }, [targetIso])
  return timeLeft
}

function downloadIcsFile() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CyP Invitaciones//Boda Sam y Edita//ES',
    'BEGIN:VEVENT',
    'DTSTART:20270206T200000Z',
    'DTEND:20270207T040000Z',
    'SUMMARY:Boda de Sam y Edita',
    'DESCRIPTION:Con la bendicion de Dios, celebramos la boda de Sam y Edita. Ceremonia: MMM (Movimiento Misionero Mundial) Los Andes (3:00 pm). Recepcion: Tres Raices - Pomalca (6:30 pm).',
    'LOCATION:MMM (Movimiento Misionero Mundial) Los Andes, Huayna Capac 1366, La Victoria, Chiclayo',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'Boda-Sam-y-Edita-2027.ics'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export default function CountdownBand() {
  const countdown = useCountdown(WEDDING_CONFIG.date.iso)

  return (
    <section className="velvet-olive relative overflow-hidden py-16 text-center text-ivory sm:py-20">
      {/* Decorative subtle radial light */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6"
      >
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.34em] text-gold-light">
          Reserva la Fecha
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-ivory sm:text-3xl">
          Falta muy poco para el gran día
        </h2>
        <p className="mt-1.5 font-serif text-lg italic text-gold-pale/90">
          {WEDDING_CONFIG.date.fullText}
        </p>

        <BotanicalDivider dark />

        {/* High-contrast champagne-gold countdown cards */}
        <div className="mx-auto mt-6 grid max-w-lg grid-cols-4 gap-2.5 sm:gap-4">
          {[
            { label: 'Días', value: countdown.days },
            { label: 'Horas', value: countdown.hours },
            { label: 'Minutos', value: countdown.minutes },
            { label: 'Segundos', value: countdown.seconds },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-gold-light/30 bg-ivory/[0.06] px-2 py-4 backdrop-blur-md sm:py-5"
            >
              <span className="gold-luminous block font-display text-2xl font-semibold sm:text-4xl">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="mt-1 block font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-gold-pale/80 sm:text-[10px]">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* HD Trimmed Calendar Video (Golden heart on 6) */}
        <div className="mx-auto mt-9 max-w-[330px] rounded-[2rem] border border-gold-light/35 bg-ivory/[0.06] p-2.5 shadow-2xl backdrop-blur-sm">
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

        {/* Calendar Action Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={WEDDING_CONFIG.date.googleCalendarUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-7 py-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory shadow-gold transition hover:brightness-110 sm:w-auto"
          >
            <CalendarPlus className="h-4 w-4" />
            Google Calendar
          </a>

          <button
            type="button"
            onClick={downloadIcsFile}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-light/45 bg-ivory/[0.08] px-6 py-3.5 font-display text-[11px] font-medium uppercase tracking-[0.2em] text-gold-pale transition hover:bg-ivory/[0.15] sm:w-auto"
          >
            <Download className="h-4 w-4 text-gold-light" />
            Apple / iPhone (.ics)
          </button>
        </div>
      </motion.div>
    </section>
  )
}
