import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react'
import { WEDDING_CONFIG } from '../config/weddingConfig'
import { BotanicalDivider, CornerFiligree } from './SectionOrnament'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function PhotoGallerySection() {
  const photos = WEDDING_CONFIG.gallery || []
  const [activeIdx, setActiveIdx] = useState(null)

  useEffect(() => {
    if (activeIdx === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [activeIdx])

  if (!photos.length) return null

  const featured = photos[0]
  const rest = photos.slice(1)

  const openPhoto = (idx) => setActiveIdx(idx)
  const closePhoto = () => setActiveIdx(null)
  const prevPhoto = (e) => {
    e.stopPropagation()
    setActiveIdx((i) => (i === 0 ? photos.length - 1 : i - 1))
  }
  const nextPhoto = (e) => {
    e.stopPropagation()
    setActiveIdx((i) => (i === photos.length - 1 ? 0 : i + 1))
  }

  const lightbox = (
    <AnimatePresence>
      {activeIdx !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closePhoto}
          style={{ backgroundColor: 'rgba(10, 20, 14, 0.94)' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={closePhoto}
            aria-label="Cerrar fotografía"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold-light/55 bg-olive-deep text-ivory shadow-xl transition hover:bg-olive"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={prevPhoto}
            aria-label="Foto anterior"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light/55 bg-olive-deep text-ivory shadow-xl transition hover:bg-olive sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-3xl flex-col items-center text-center"
          >
            <img
              src={photos[activeIdx].src}
              alt={photos[activeIdx].caption}
              className="mx-auto max-h-[72vh] w-auto rounded-2xl border-2 border-gold/65 object-contain shadow-2xl"
            />
            <div className="mt-4 inline-flex flex-col items-center gap-1 rounded-2xl border border-gold/55 bg-olive-deep/95 px-5 py-2.5 shadow-xl">
              <p className="font-serif text-base font-medium italic text-ivory sm:text-lg">
                {photos[activeIdx].caption}
              </p>
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                {activeIdx + 1} / {photos.length}
              </span>
            </div>
          </motion.div>

          <button
            type="button"
            onClick={nextPhoto}
            aria-label="Foto siguiente"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light/55 bg-olive-deep text-ivory shadow-xl transition hover:bg-olive sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <>
      <motion.section
        id="galeria"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="editorial-card scroll-mt-8 relative rounded-[2rem] p-5 sm:p-10"
      >
        <CornerFiligree position="tl" />
        <CornerFiligree position="tr" />
        <CornerFiligree position="bl" />
        <CornerFiligree position="br" />

        <div className="text-center">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.32em] text-gold-dark">
            Momentos Inolvidables
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-olive-deep sm:text-3xl">
            Nuestra Historia en Fotos
          </h2>
          <p className="mx-auto mt-2 max-w-md font-serif text-lg italic text-olive-deep/80">
            Cada instante juntos es una muestra de la fidelidad y el amor de Dios.
          </p>
        </div>

        {/* Featured Hero Photo (chosen by Sam & Edita) */}
        <div className="mt-7">
          <button
            type="button"
            onClick={() => openPhoto(0)}
            className="group relative block w-full overflow-hidden rounded-2xl border-2 border-gold/65 bg-olive-deep/5 shadow-editorial focus:outline-none"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={featured.src}
                alt={featured.caption}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_22%] transition duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive-deep/80 via-olive-deep/25 to-transparent px-4 pb-3.5 pt-10 text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-light/60 bg-olive-deep/85 px-3 py-0.5 font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm">
                <Heart className="h-2.5 w-2.5 fill-gold-light text-gold-light" />
                {featured.caption}
              </span>
            </div>
          </button>
        </div>

        {/* Editorial 2-Column Gallery Grid for the remaining 5 photos */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
          {rest.map((item, idx) => {
            const globalIdx = idx + 1
            const isFullWidthLast = idx === rest.length - 1 && rest.length % 2 === 1
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => openPhoto(globalIdx)}
                className={`group relative overflow-hidden rounded-2xl border border-gold/45 bg-cream shadow-sm transition hover:border-gold focus:outline-none ${
                  isFullWidthLast ? 'col-span-2 aspect-[16/10]' : item.portrait ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_20%] transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-olive-deep/45 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              </button>
            )
          })}
        </div>

        <p className="mt-4 text-center font-sans text-[10px] uppercase tracking-[0.2em] text-olive/60">
          Toca cualquier fotografía para verla en grande
        </p>

        <BotanicalDivider />
      </motion.section>

      {typeof document !== 'undefined' ? createPortal(lightbox, document.body) : null}
    </>
  )
}
