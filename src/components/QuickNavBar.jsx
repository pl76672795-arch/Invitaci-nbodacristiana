import React, { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  Disc3,
  HeartHandshake,
  Calendar,
  MapPin,
  Clock,
  Gift,
  CheckCircle2,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'vinilo', label: 'Música', icon: Disc3 },
  { id: 'padres', label: 'Padres', icon: HeartHandshake },
  { id: 'fecha', label: 'Fecha', icon: Calendar },
  { id: 'ubicacion', label: 'Ubicación', icon: MapPin },
  { id: 'itinerario', label: 'Programa', icon: Clock },
  { id: 'regalos', label: 'Regalos', icon: Gift },
  { id: 'asistencia', label: 'Asistencia', icon: CheckCircle2 },
]

export default function QuickNavBar() {
  const [activeId, setActiveId] = useState('vinilo')
  const [visible, setVisible] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28 })

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.45)

      let current = NAV_ITEMS[0].id
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 160) {
            current = item.id
          }
        }
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      aria-label="Navegación rápida de la invitación"
      initial={false}
      animate={{
        y: visible ? 0 : -84,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-40 border-b border-gold/30 bg-ivory/92 shadow-sm backdrop-blur-md"
    >
      {/* Golden scroll progress hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="h-[2.5px] w-full bg-gradient-to-r from-gold-dark via-gold to-gold-light"
      />

      <div className="mx-auto flex max-w-3xl items-center gap-1.5 overflow-x-auto px-3 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeId === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] transition ${
                isActive
                  ? 'border-olive-deep bg-olive-deep text-gold-light shadow-sm'
                  : 'border-gold/35 bg-cream/80 text-olive-deep hover:border-gold hover:bg-parchment'
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-gold-light' : 'text-gold-dark'}`} />
              <span>{item.label}</span>
            </a>
          )
        })}
      </div>
    </motion.nav>
  )
}
