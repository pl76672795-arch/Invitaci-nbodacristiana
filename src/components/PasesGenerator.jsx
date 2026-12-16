import React, { useState } from 'react'
import { Copy, Check, ExternalLink, Send, Sparkles, ArrowLeft } from 'lucide-react'
import { WEDDING_CONFIG } from '../config/weddingConfig'

export default function PasesGenerator() {
  const [guestName, setGuestName] = useState('')
  const [passes, setPasses] = useState('2')
  const [copied, setCopied] = useState(false)

  const baseUrl = WEDDING_CONFIG.couple.siteUrl.replace(/\/$/, '')
  const trimmedName = guestName.trim()
  const generatedUrl = trimmedName
    ? `${baseUrl}/?invitado=${encodeURIComponent(trimmedName)}&pases=${encodeURIComponent(passes)}`
    : `${baseUrl}/`

  const whatsappMessage = trimmedName
    ? `Con la bendición de Dios, nos llena de alegría invitar a *${trimmedName}* a nuestra boda (${passes} ${
        Number(passes) === 1 ? 'pase reservado' : 'pases reservados'
      }).\n\nSábado 6 de febrero de 2027 · Sam & Edita\n\nAbre tu invitación aquí:\n${generatedUrl}`
    : `Con la bendición de Dios, te invitamos a celebrar nuestra boda el sábado 6 de febrero de 2027 · Sam & Edita.\n\nAbre tu invitación aquí:\n${generatedUrl}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback
    }
  }

  return (
    <div className="paper-texture min-h-screen px-4 py-10">
      <div className="mx-auto max-w-lg">
        <a
          href="/"
          className="mb-6 inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-olive/70 transition hover:text-gold-dark"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver a la invitación
        </a>

        <div className="editorial-frame rounded-3xl p-6 shadow-editorial sm:p-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.28em] text-gold-dark">
              <Sparkles className="h-3.5 w-3.5" />
              Panel privado de novios
            </span>
            <h1 className="mt-2 font-script text-5xl text-olive">Sam &amp; Edita</h1>
            <p className="mt-1 font-serif text-base italic text-olive/75">
              Generador de pases personalizados
            </p>
          </div>

          <div className="mt-7 space-y-5">
            <div>
              <label className="block font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-olive/75">
                Nombre del invitado o familia
              </label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Ej. Familia Pérez Rodríguez"
                className="mt-2 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 font-serif text-lg text-olive outline-none transition focus:border-gold"
              />
            </div>

            <div>
              <label className="block font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-olive/75">
                Cantidad de pases reservados
              </label>
              <div className="mt-2 grid grid-cols-5 gap-2">
                {['1', '2', '3', '4', '5'].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPasses(n)}
                    className={`rounded-xl border py-2.5 font-display text-sm font-semibold transition ${
                      passes === n
                        ? 'border-gold bg-olive text-ivory shadow-gold'
                        : 'border-gold/30 bg-ivory text-olive hover:border-gold'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gold/25 bg-cream/70 p-4">
              <p className="font-sans text-[9px] uppercase tracking-[0.24em] text-olive/60">
                Enlace personalizado
              </p>
              <p className="mt-1.5 break-all font-mono text-xs text-olive-deep">{generatedUrl}</p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 bg-ivory px-5 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-olive transition hover:bg-cream"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Copy className="h-4 w-4 text-gold-dark" />}
                {copied ? '¡Enlace copiado!' : 'Copiar enlace'}
              </button>

              <a
                href={generatedUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-olive/20 bg-cream px-5 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-olive transition hover:bg-parchment"
              >
                <ExternalLink className="h-4 w-4 text-gold-dark" />
                Probar pase
              </a>
            </div>

            <a
              href={`https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-olive px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.22em] text-ivory shadow-editorial transition hover:bg-olive-deep"
            >
              <Send className="h-4 w-4 text-gold-light" />
              Enviar invitación por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
