import React, { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Church, Camera, Sparkles, Utensils } from 'lucide-react'
import { WEDDING_CONFIG } from '../config/weddingConfig'
import { BotanicalDivider, CornerFiligree } from './SectionOrnament'

const STEP_ICONS = [Church, Camera, Sparkles, Utensils]

export default function TimelineSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 65%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <motion.section
      ref={containerRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8 }}
      className="editorial-card relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10"
    >
      <CornerFiligree position="tl" />
      <CornerFiligree position="tr" />
      <CornerFiligree position="bl" />
      <CornerFiligree position="br" />

      <div className="text-center">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-dark">
          Programa del Día
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-olive-deep sm:text-3xl">
          Nuestro Itinerario
        </h2>
        <BotanicalDivider />
      </div>

      <div className="relative mx-auto mt-8 max-w-md pl-12">
        {/* Background static track */}
        <div className="absolute bottom-4 left-[19px] top-4 w-[2px] bg-gold/20" />
        {/* Scroll-animated golden progress line */}
        <motion.div
          style={{ scaleY, transformOrigin: 'top' }}
          className="absolute bottom-4 left-[19px] top-4 w-[2px] bg-gradient-to-b from-gold-dark via-gold to-gold-light"
        />

        <div className="space-y-6">
          {WEDDING_CONFIG.timeline.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length]
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative rounded-2xl border border-gold/25 bg-cream/65 p-4 text-left"
              >
                <span className="absolute -left-12 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-gold bg-ivory text-gold-dark shadow-sm">
                  <Icon className="h-4 w-4" />
                </span>

                <span className="inline-block rounded-full bg-olive-deep px-2.5 py-0.5 font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                  {step.time}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-olive-deep">
                  {step.title}
                </h3>
                <p className="mt-0.5 font-serif text-base italic leading-snug text-olive/80">
                  {step.detail}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}
