import { useState, useCallback } from 'react'
import { Check, Clock, Users, CalendarBlank, WhatsappLogo, Envelope } from '@phosphor-icons/react'
import woodTableBg from '@/assets/wood_table.jpg'

type Step = 'diners' | 'date' | 'summary' | 'success'
type SlotStatus = 'available' | 'last_tables' | 'full'

interface TimeSlot {
  time: string
  status: SlotStatus
}

interface ReservaData {
  comensales: number
  fecha: string
  hora: string
  email: string
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

function generarHorarios(fecha: string): TimeSlot[] {
  const slots: string[] = []
  for (let h = 13; h <= 21; h++) {
    slots.push(`${h}:00`)
    if (h < 21) slots.push(`${h}:30`)
  }

  const daySeed = fecha.split('-').reduce((a, b) => a + Number.parseInt(b), 0)

  return slots.map((time, i) => {
    const rand = seededRandom(daySeed * 100 + i * 7)
    const status: SlotStatus =
      rand < 0.45 ? 'available' : rand < 0.75 ? 'last_tables' : 'full'
    return { time, status }
  })
}

function formatFecha(fecha: string): string {
  return new Date(fecha + 'T12:00:00').toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function hoy(): string {
  return new Date().toISOString().split('T')[0]
}

function dentroDe30Dias(): string {
  const d = new Date()
  d.setDate(d.getDate() + 30)
  return d.toISOString().split('T')[0]
}

function StepDiners({
  value,
  onChange,
  onNext,
}: {
  value: number
  onChange: (n: number) => void
  onNext: () => void
}) {
  const opciones = [1, 2, 3, 4, 5, 6, 8, 10]

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
          Paso 1 de 3
        </p>
        <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-soft-text">
          ¿Cuántos serán?
        </h2>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {opciones.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`rounded-lg border p-4 text-center transition-all duration-200 ${
              value === n
                ? 'border-soft-text bg-soft-text text-white'
                : 'border-soft-border bg-soft-surface text-soft-text hover:border-soft-muted'
            }`}
          >
            <span className="block text-lg font-sans font-medium">{n}</span>
            <span className="block text-xs font-sans text-soft-muted">
              {n === 1 ? 'persona' : 'personas'}
            </span>
          </button>
        ))}
      </div>
      <button
        onClick={onNext}
        className="w-full rounded-lg bg-soft-text px-6 py-3 text-sm font-sans font-normal text-white transition-colors hover:bg-[#333333] active:scale-[0.98] cursor-pointer"
      >
        Continuar
      </button>
    </div>
  )
}

function StepDate({
  fecha,
  hora,
  horarios,
  onFechaChange,
  onHoraChange,
  onBack,
  onNext,
}: {
  fecha: string
  hora: string
  horarios: TimeSlot[]
  onFechaChange: (f: string) => void
  onHoraChange: (h: string) => void
  onBack: () => void
  onNext: () => void
}) {
  const estadoLabel: Record<SlotStatus, string> = {
    available: 'Disponible',
    last_tables: 'Últimas mesas',
    full: 'Completo',
  }

  const estadoColor: Record<SlotStatus, string> = {
    available: 'bg-pale-green text-pale-green-text',
    last_tables: 'bg-pale-yellow text-pale-yellow-text',
    full: 'bg-pale-red text-pale-red-text',
  }

  const estadoBorder: Record<SlotStatus, string> = {
    available: 'border-pale-green',
    last_tables: 'border-pale-yellow',
    full: 'border-pale-red',
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
          Paso 2 de 3
        </p>
        <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-soft-text">
          ¿Cuándo vienes?
        </h2>
      </div>

      <div>
        <label className="mb-2 block text-sm font-sans font-medium text-soft-text">
          Fecha
        </label>
        <input
          type="date"
          value={fecha}
          min={hoy()}
          max={dentroDe30Dias()}
          onChange={(e) => {
            onFechaChange(e.target.value)
          }}
          className="w-full rounded-lg border border-soft-border bg-soft-surface px-4 py-3 text-sm text-soft-text focus:outline-none focus:ring-2 focus:ring-soft-text/20"
        />
      </div>

      {fecha && (
        <div>
          <label className="mb-3 block text-sm font-sans font-medium text-soft-text">
            Horario
          </label>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {horarios.map((slot) => {
              const disabled = slot.status === 'full'
              return (
                <button
                  key={slot.time}
                  type="button"
                  disabled={disabled}
                  onClick={() => onHoraChange(slot.time)}
                  className={`rounded-lg border p-3 text-center transition-all duration-200 ${
                    disabled
                      ? 'cursor-not-allowed opacity-40'
                      : hora === slot.time
                        ? 'border-soft-text bg-soft-text text-white'
                        : 'cursor-pointer hover:border-soft-muted'
                  } ${disabled ? 'bg-soft-surface' : estadoColor[slot.status]} ${estadoBorder[slot.status]}`}
                >
                  <span className="block text-sm font-sans font-medium">
                    {slot.time}
                  </span>
                  <span className="mt-0.5 block text-[10px] font-sans font-normal uppercase tracking-[0.03em]">
                    {estadoLabel[slot.status]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 cursor-pointer rounded-lg border border-soft-border px-6 py-3 text-sm font-sans font-normal text-soft-text transition-colors hover:bg-soft-surface active:scale-[0.98]"
        >
          Atrás
        </button>
        <button
          onClick={onNext}
          disabled={!fecha || !hora}
          className="flex-1 cursor-pointer rounded-lg bg-soft-text px-6 py-3 text-sm font-sans font-normal text-white transition-colors hover:bg-[#333333] disabled:pointer-events-none disabled:opacity-30 active:scale-[0.98]"
        >
          Continuar
        </button>
      </div>
    </div>
  )
}

function StepSummary({
  data,
  email,
  onEmailChange,
  onBack,
  onConfirm,
  loading,
}: {
  data: ReservaData
  email: string
  onEmailChange: (e: string) => void
  onBack: () => void
  onConfirm: () => void
  loading: boolean
}) {
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
          Paso 3 de 3
        </p>
        <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-soft-text">
          Confirma tu reserva
        </h2>
      </div>

      <div className="space-y-4 rounded-lg border border-soft-border bg-soft-bg p-6">
        <div className="flex items-center gap-3">
          <Users size={18} className="text-soft-muted shrink-0" />
          <div>
            <p className="text-xs font-sans font-normal uppercase tracking-[0.05em] text-soft-muted">
              Comensales
            </p>
            <p className="text-sm font-sans font-medium text-soft-text">
              {data.comensales}{' '}
              {data.comensales === 1 ? 'persona' : 'personas'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <CalendarBlank size={18} className="text-soft-muted shrink-0" />
          <div>
            <p className="text-xs font-sans font-normal uppercase tracking-[0.05em] text-soft-muted">
              Fecha
            </p>
            <p className="text-sm font-sans font-medium text-soft-text">
              {formatFecha(data.fecha)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Clock size={18} className="text-soft-muted shrink-0" />
          <div>
            <p className="text-xs font-sans font-normal uppercase tracking-[0.05em] text-soft-muted">
              Hora
            </p>
            <p className="text-sm font-sans font-medium text-soft-text">
              {data.hora}
            </p>
          </div>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-sans font-medium text-soft-text">
          Correo electrónico *
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          placeholder="tu@correo.com"
          className="w-full rounded-lg border border-soft-border bg-soft-surface px-4 py-3 text-sm text-soft-text placeholder:text-soft-muted focus:outline-none focus:ring-2 focus:ring-soft-text/20"
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          disabled={loading}
          className="flex-1 cursor-pointer rounded-lg border border-soft-border px-6 py-3 text-sm font-sans font-normal text-soft-text transition-colors hover:bg-soft-surface disabled:pointer-events-none disabled:opacity-30 active:scale-[0.98]"
        >
          Atrás
        </button>
        <button
          onClick={onConfirm}
          disabled={loading || !emailValido}
          className="flex-1 cursor-pointer rounded-lg bg-soft-text px-6 py-3 text-sm font-sans font-normal text-white transition-colors hover:bg-[#333333] disabled:pointer-events-none disabled:opacity-30 active:scale-[0.98]"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Reservando...
            </span>
          ) : (
            'Reservar mesa'
          )}
        </button>
      </div>
    </div>
  )
}

function SuccessView({ data, onNew }: { data: ReservaData; onNew: () => void }) {
  return (
    <div className="space-y-6 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-pale-green">
        <Check size={28} className="text-pale-green-text" />
      </div>

      <div>
        <h2 className="font-serif text-3xl font-normal tracking-tight text-soft-text">
          ¡Reserva confirmada!
        </h2>
        <p className="mt-2 text-sm font-sans font-light text-soft-muted">
          Te esperamos en La Mesa
        </p>
      </div>

      <div className="space-y-3 rounded-lg border border-soft-border bg-soft-bg p-6 text-left">
        <div className="flex items-center gap-3">
          <Users size={18} className="text-soft-muted shrink-0" />
          <p className="text-sm font-sans font-medium text-soft-text">
            {data.comensales}{' '}
            {data.comensales === 1 ? 'persona' : 'personas'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <CalendarBlank size={18} className="text-soft-muted shrink-0" />
          <p className="text-sm font-sans font-medium text-soft-text">
            {formatFecha(data.fecha)}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Clock size={18} className="text-soft-muted shrink-0" />
          <p className="text-sm font-sans font-medium text-soft-text">
            {data.hora}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Envelope size={18} className="text-soft-muted shrink-0" />
          <p className="text-sm font-sans font-medium text-soft-text">
            {data.email}
          </p>
        </div>
      </div>

      <p className="text-xs font-sans font-semibold leading-relaxed text-pale-red-text">
        Si no llegas dentro de los primeros 15 minutos posteriores a la hora
        acordada, la mesa quedará libre.
      </p>

      <button
        onClick={onNew}
        className="w-full cursor-pointer rounded-lg bg-soft-text px-6 py-3 text-sm font-sans font-normal text-white transition-colors hover:bg-[#333333] active:scale-[0.98]"
      >
        Nueva reserva
      </button>
    </div>
  )
}

export function Reservas() {
  const [step, setStep] = useState<Step>('diners')
  const [comensales, setComensales] = useState(2)
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const horarios = fecha ? generarHorarios(fecha) : []

  const handleConfirm = useCallback(async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(false)
    setStep('success')
  }, [])

  const handleNew = useCallback(() => {
    setStep('diners')
    setFecha('')
    setHora('')
    setEmail('')
    setComensales(2)
  }, [])

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <div className="text-center">
        <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-soft-text">
          Reserva tu mesa
        </h1>
        <p className="mt-2 text-sm font-sans font-light text-soft-muted">
          Elige el día y la hora que mejor te acomoden
        </p>
      </div>

      <div className="mt-8 rounded-xl border border-soft-border bg-cover bg-center p-8 shadow-sm"
        style={{ backgroundImage: `linear-gradient(rgba(247,246,243,0.45), rgba(247,246,243,0.45)), url(${woodTableBg})` }}>
        {step === 'diners' && (
          <StepDiners
            value={comensales}
            onChange={setComensales}
            onNext={() => setStep('date')}
          />
        )}

        {step === 'date' && (
          <StepDate
            fecha={fecha}
            hora={hora}
            horarios={horarios}
            onFechaChange={(f) => {
              setFecha(f)
              setHora('')
            }}
            onHoraChange={setHora}
            onBack={() => setStep('diners')}
            onNext={() => setStep('summary')}
          />
        )}

        {step === 'summary' && (
          <StepSummary
            data={{ comensales, fecha, hora, email }}
            email={email}
            onEmailChange={setEmail}
            onBack={() => {
              setStep('date')
            }}
            onConfirm={handleConfirm}
            loading={loading}
          />
        )}

        {step === 'success' && (
          <SuccessView data={{ comensales, fecha, hora, email }} onNew={handleNew} />
        )}
      </div>

      <div className="mt-10 text-center">
        <p className="text-sm font-sans font-light text-soft-muted">
          ¿Necesitas reservar con más de 30 días de anticipación?
        </p>
        <p className="text-sm font-sans font-light text-soft-muted">
          ¡Contáctanos!
        </p>
        <div className="mt-4 flex justify-center gap-4">
          <span className="inline-flex cursor-default items-center gap-2 rounded-lg border border-soft-border px-5 py-2.5 text-sm font-sans font-normal text-soft-text">
            <WhatsappLogo size={18} className="text-pale-green-text" />
            WhatsApp
          </span>
          <span className="inline-flex cursor-default items-center gap-2 rounded-lg border border-soft-border px-5 py-2.5 text-sm font-sans font-normal text-soft-text">
            <Envelope size={18} className="text-pale-blue-text" />
            Correo
          </span>
        </div>
      </div>
    </div>
  )
}
