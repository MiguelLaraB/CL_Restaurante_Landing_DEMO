import { Link } from 'react-router-dom'
import { MapPin, Clock, Phone, Tag, InstagramLogo, FacebookLogo, TiktokLogo, CaretDown } from '@phosphor-icons/react'
import { useInView } from '@/lib/useInView'
import woodTableBg from '@/assets/wood_table.jpg'
import iconoTacos from '@/assets/tacos.png'
import iconoDiscount from '@/assets/discount.png'
import iconoGente from '@/assets/gente.png'
import iconoDrinks from '@/assets/drinks.png'

const especialidades = [
  {
    nombre: 'Mole Poblano',
    desc: 'Chocolate, especias y chiles en una salsa de coccion lenta',
    precio: 280,
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    tag: 'Clasico',
    tagColor: 'bg-pale-yellow text-pale-yellow-text' as const,
  },
  {
    nombre: 'Tacos al Pastor',
    desc: 'Cerdo marinado con achiote, pina asada y cilantro fresco',
    precio: 160,
    img: 'https://images.unsplash.com/photo-1660180750968-4fbc84789a96?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tag: 'Popular',
    tagColor: 'bg-pale-red text-pale-red-text' as const,
  },
  {
    nombre: 'Chiles en Nogada',
    desc: 'Chiles poblanos rellenos con capeado de nuez y granada',
    precio: 320,
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
    tag: 'De temporada',
    tagColor: 'bg-pale-green text-pale-green-text' as const,
  },
]

const ubicaciones = [
  {
    nombre: 'Plaza Central',
    direccion: 'Calle Principal 123',
    colonia: 'Centro',
    telefono: '+52 555 123 4567',
    horario: 'Lun–Sab 1pm–11pm  /  Dom 2pm–10pm',
    tag: 'Centro',
    tagColor: 'bg-pale-blue text-pale-blue-text' as const,
  },
  {
    nombre: 'Colonia Roma',
    direccion: 'Av. Insurgentes 456',
    colonia: 'Roma Norte',
    telefono: '+52 555 987 6543',
    horario: 'Lun–Sab 1pm–11pm  /  Dom 2pm–10pm',
    tag: 'Roma',
    tagColor: 'bg-pale-yellow text-pale-yellow-text' as const,
  },
]

const promociones = [
  {
    dia: 'Martes',
    titulo: '2x1 en Tacos al Pastor',
    desc: 'Todos los martes, ordena un taco y el segundo va por cuenta de la casa.',
    bg: 'bg-pale-red',
    textColor: 'text-pale-red-text',
    icono: iconoTacos,
  },
  {
    dia: 'Jueves',
    titulo: '15% OFF en Mole Poblano',
    desc: 'Nuestro mole tradicional con descuento especial los jueves.',
    bg: 'bg-pale-yellow',
    textColor: 'text-pale-yellow-text',
    icono: iconoDiscount,
  },
  {
    dia: 'Sábado',
    titulo: '10% OFF para grupos',
    desc: 'Ven con 4 personas o más y recibe un descuento en tu cuenta total.',
    bg: 'bg-pale-blue',
    textColor: 'text-pale-blue-text',
    icono: iconoGente,
  },
  {
    dia: 'Happy Hour',
    titulo: '2x1 en Bebidas',
    desc: 'De 5:00 a 7:00 pm, todas las bebidas van 2x1.',
    bg: 'bg-pale-green',
    textColor: 'text-pale-green-text',
    icono: iconoDrinks,
  },
]

const faqs = [
  {
    q: '¿Aceptan mascotas?',
    a: 'Sí, amamos a los peludos. Recibimos mascotas en nuestra terraza y áreas al aire libre.',
  },
  {
    q: '¿Hay estacionamiento?',
    a: 'Contamos con estacionamiento privado para 20 vehículos, además de fácil acceso a estacionamientos públicos cercanos.',
  },
  {
    q: '¿Se permiten niños?',
    a: 'Claro, los niños son bienvenidos. Tenemos un menú infantil y áreas familiares.',
  },
  {
    q: '¿Aceptan tarjetas?',
    a: 'Aceptamos todas las tarjetas de crédito y débito, así como pagos en efectivo y transferencias.',
  },
  {
    q: '¿Hay opciones vegetarianas?',
    a: 'Sí, contamos con varios platillos vegetarianos y veganos. Pregunta a tu mesero por nuestras opciones del día.',
  },
]

const redes = [
  { icon: InstagramLogo, label: 'Instagram', hoverColor: 'hover:text-pale-red-text' },
  { icon: FacebookLogo, label: 'Facebook', hoverColor: 'hover:text-pale-blue-text' },
  { icon: TiktokLogo, label: 'TikTok', hoverColor: 'hover:text-pale-green-text' },
]

function ScrollSection({ children, className = '', style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${inView ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        } ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}

function formatPrecio(n: number) {
  return '$' + n.toString()
}

export function Home() {
  return (
    <>
      {/* ambient blob layer */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-48 -right-48 h-[700px] w-[700px] animate-ambient-drift rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.08),transparent_70%)] opacity-[0.04]" />
        <div className="absolute -bottom-48 -left-48 h-[600px] w-[600px] animate-ambient-drift-reverse rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.06),transparent_70%)] opacity-[0.03]" />
      </div>

      {/* hero */}
      <section className="relative z-10 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
            alt=""
            className="h-full w-full object-cover opacity-[0.22]"
          />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 py-32">
          <h1 className="font-serif text-6xl font-normal leading-[1.1] -tracking-[0.03em] text-soft-text md:text-8xl">
            La Mesa
          </h1>
          <p className="mt-5 max-w-xl text-lg font-sans font-light leading-relaxed text-soft-text">
            Cocina tradicional mexicana. Recetas de familia,
            ingredientes frescos y un trato que se siente como en casa.
          </p>
          <div className="mt-10">
            <Link
              to="/reservas"
              className="inline-block rounded bg-soft-text px-8 py-3 text-sm font-sans font-normal text-white transition-colors hover:bg-[#333333] active:scale-[0.98]"
            >
              Reservar mesa
            </Link>
          </div>
        </div>
      </section>

      {/* especialidades */}
      <section className="relative z-10 mx-auto max-w-5xl px-4 py-32">
        <ScrollSection>
          <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
            Especialidades
          </p>
        </ScrollSection>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {especialidades.map((item) => (
            <ScrollSection
              key={item.nombre}
              className="group border border-soft-border rounded-2xl bg-cover bg-center p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
              style={{ backgroundImage: `linear-gradient(rgba(247,246,243,0.30), rgba(247,246,243,0.30)), url(${woodTableBg})` }}
            >
              <div className="overflow-hidden rounded-sm aspect-[4/3]">
                <img
                  src={item.img}
                  alt={item.nombre}
                  className="h-full w-full object-cover brightness-[0.92] saturate-[0.7] transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="mt-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-2xl font-normal tracking-tight text-soft-text">
                    {item.nombre}
                  </h3>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-sans font-normal uppercase tracking-[0.05em] ${item.tagColor}`}
                  >
                    {item.tag}
                  </span>
                </div>
                <p className="mt-2 text-base font-sans font-semibold leading-relaxed text-soft-muted">
                  {item.desc}
                </p>
                <p className="mt-3 font-sans text-lg font-normal text-soft-text">
                  {formatPrecio(item.precio)}
                </p>
              </div>
            </ScrollSection>
          ))}
        </div>
      </section>

      {/* promociones */}
      <section className="relative z-10 bg-soft-bg border-t border-soft-border">
        <div className="mx-auto max-w-5xl px-4 py-32">
          <ScrollSection>
            <div className="flex items-center gap-2">
              <Tag size={14} className="text-soft-muted" />
              <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
                Promociones activas
              </p>
            </div>
          </ScrollSection>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {promociones.map((promo) => (
              <ScrollSection
                key={promo.titulo}
                className="group rounded-2xl border border-soft-border bg-soft-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-soft-bg">
                    <img src={promo.icono} alt="" className="h-full w-full object-cover" />
                  </span>
                  <div className="min-w-0">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-sans font-semibold uppercase tracking-[0.05em] ${promo.bg} ${promo.textColor}`}>
                      {promo.dia}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-normal tracking-tight text-soft-text underline decoration-pale-red-text decoration-2 underline-offset-4">
                      {promo.titulo}
                    </h3>
                    <p className="mt-1 text-sm font-sans font-light leading-relaxed text-soft-muted">
                      {promo.desc}
                    </p>
                  </div>
                </div>
              </ScrollSection>
            ))}
          </div>
        </div>
      </section>

      {/* ubicaciones */}
      <section className="relative z-10 border-t border-soft-border bg-soft-bg">
        <div className="mx-auto max-w-5xl px-4 py-32">
          <ScrollSection>
            <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
              Ubicaciones
            </p>
          </ScrollSection>

          <div className="mt-10 grid gap-6 lg:grid-cols-5">
            {/* location cards — 2 columns */}
            <div className="space-y-6 lg:col-span-2">
              {ubicaciones.map((loc) => (
                <ScrollSection
                  key={loc.nombre}
                  className="group border border-soft-border bg-soft-surface rounded-lg p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
                >
                  <div className="flex items-center gap-3">
                    <h3 className="font-serif text-lg font-normal tracking-tight text-soft-text">
                      {loc.nombre}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-sans font-normal uppercase tracking-[0.05em] ${loc.tagColor}`}
                    >
                      {loc.tag}
                    </span>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        size={14}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-soft-muted transition-colors duration-300 group-hover:text-soft-text"
                      />
                      <div>
                        <p className="text-sm font-sans font-light text-soft-text">
                          {loc.direccion}
                        </p>
                        <p className="text-sm font-sans font-light text-soft-muted">
                          {loc.colonia}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone
                        size={14}
                        weight="bold"
                        className="shrink-0 text-soft-muted"
                      />
                      <p className="text-sm font-sans font-light text-soft-text">
                        {loc.telefono}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock
                        size={14}
                        weight="bold"
                        className="shrink-0 text-soft-muted"
                      />
                      <p className="text-sm font-sans font-light text-soft-muted">
                        {loc.horario}
                      </p>
                    </div>
                  </div>
                </ScrollSection>
              ))}
            </div>

            {/* map — 3 columns */}
            <ScrollSection className="lg:col-span-3">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-soft-border">
                <iframe
                  src="https://maps.google.com/maps?q=19.42,-99.15&z=14&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'saturate(0.6) hue-rotate(5deg)' }}
                  title="Mapa de ubicaciones"
                  loading="lazy"
                />
              </div>
            </ScrollSection>
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="relative z-10 border-t border-soft-border bg-soft-bg">
        <div className="mx-auto max-w-3xl px-4 py-32">
          <ScrollSection>
            <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
              Preguntas frecuentes
            </p>
          </ScrollSection>

          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-soft-border bg-soft-surface transition-all duration-200 open:shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-3 px-6 py-5 text-base font-sans font-medium text-soft-text transition-colors hover:text-[#333333]">
                  {faq.q}
                  <CaretDown size={16} className="shrink-0 text-soft-muted transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="border-t border-soft-border px-6 py-5">
                  <p className="text-base font-sans font-light leading-relaxed text-soft-muted">
                    {faq.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* redes sociales */}
      <section className="relative z-10 border-t border-soft-border">
        <div className="mx-auto max-w-5xl px-4 py-32 text-center">
          <ScrollSection>
            <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
              Síguenos
            </p>
          </ScrollSection>

          <div className="mt-10 flex justify-center gap-10">
            {redes.map((red) => (
              <span
                key={red.label}
                className={`flex h-20 w-20 cursor-default flex-col items-center justify-center gap-1.5 rounded-full border border-soft-border bg-soft-surface text-soft-muted transition-all duration-300 hover:-translate-y-1 hover:border-soft-border hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] ${red.hoverColor}`}
              >
                <red.icon size={30} />
                <span className="text-[10px] font-sans font-normal uppercase tracking-[0.05em]">
                  {red.label}
                </span>
              </span>
            ))}
          </div>

          <p className="mt-6 text-sm font-sans font-light text-soft-muted">
            @lamesa.mx
          </p>
        </div>
      </section>

      {/* cta */}
      <section className="relative z-10 border-t border-soft-border">
        <div className="mx-auto max-w-5xl px-4 py-32 text-center">
          <ScrollSection>
            <p className="text-xs font-sans font-normal tracking-[0.05em] uppercase text-soft-muted">
              Listo para venir?
            </p>
            <Link
              to="/reservas"
              className="mt-6 inline-block rounded bg-soft-text px-10 py-3 text-sm font-sans font-normal text-white transition-colors hover:bg-[#333333] active:scale-[0.98]"
            >
              Reservar mesa
            </Link>
          </ScrollSection>
        </div>
      </section>
    </>
  )
}
