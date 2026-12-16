import React from 'react'
import { motion } from 'framer-motion'

const MOTES = [
  { id: 1, left: '10%', size: 4, delay: 0, duration: 11 },
  { id: 2, left: '24%', size: 3, delay: 2.2, duration: 13 },
  { id: 3, left: '42%', size: 5, delay: 1.1, duration: 10 },
  { id: 4, left: '58%', size: 3, delay: 3.4, duration: 14 },
  { id: 5, left: '74%', size: 4, delay: 0.7, duration: 12 },
  { id: 6, left: '88%', size: 3, delay: 2.8, duration: 11.5 },
]

export default function FloatingMotes() {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {MOTES.map((m) => (
        <motion.span
          key={m.id}
          className="absolute bottom-[-12px] rounded-full bg-gold/45 blur-[0.5px]"
          style={{ left: m.left, width: m.size, height: m.size }}
          animate={{
            y: ['0vh', '-105vh'],
            x: [0, 14, -10, 8, 0],
            opacity: [0, 0.75, 0.45, 0.7, 0],
          }}
          transition={{
            duration: m.duration,
            delay: m.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
