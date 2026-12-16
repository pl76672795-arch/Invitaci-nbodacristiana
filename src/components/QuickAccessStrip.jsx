import React from 'react'
import { motion } from 'framer-motion'
import {
  Disc3,
  HeartHandshake,
  Calendar,
  MapPin,
  Clock,
  Gift,
  CheckCircle2,
  BookOpen,
} from 'lucide-react'

const QUICK_LINKS = [
  { id: 'vinilo', label: 'Música', icon: Disc3 },
  { id: 'padres', label: 'Padres', icon: HeartHandshake },
  { id: 'fecha', label: 'Fecha', icon: Calendar },
  { id: 'ubicacion', label: 'Ubicación', icon: MapPin },
  { id: 'itinerario', label: 'Programa', icon: Clock },
  { id: 'regalos', label: 'Regalos', icon: Gift },
  { id: 'oraciones', label: 'Oraciones', icon: BookOpen },
  { id: 'asistencia', label: 'Asistencia', icon: CheckCircle2 },
]

export default function QuickAccessStrip() {
  return (
    <motion.nav
      aria-label="Accesos rápidos de la invitación"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="editorial-card rounded-[1.75rem] px-4 py-5 sm:px-6"
    >
      <p className="mb-3.5 text-center font-sans text-[9.5px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
        Acceso Rápido
      </p>

      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8 sm:gap-2">
        {QUICK_LINKS.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group flex flex-col items-center gap-1.5 rounded-2xl border border-gold/25 bg-cream/75 px-1.5 py-3 text-center transition hover:-translate-y-0.5 hover:border-gold hover:bg-olive-deep hover:text-ivory active:scale-95"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-ivory text-gold-dark transition group-hover:border-gold-light/60 group-hover:bg-gold/20 group-hover:text-gold-light">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.1em] text-olive-deep transition group-hover:text-ivory">
                {item.label}
              </span>
            </a>
          )
        })}
      </div>
    </motion.nav>
  )
}
