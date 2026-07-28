import { useState } from 'react'
import woodTableBg from '@/assets/wood_table.jpg'

type CategoriaId = 'entradas' | 'antojitos' | 'cortes' | 'postres' | 'bebidas'

interface MenuItem {
  nombre: string
  desc: string
  precio: number
  img: string
}

const categorias: { id: CategoriaId; label: string }[] = [
  { id: 'entradas', label: 'Entradas' },
  { id: 'antojitos', label: 'Antojitos' },
  { id: 'cortes', label: 'Cortes' },
  { id: 'postres', label: 'Postres' },
  { id: 'bebidas', label: 'Bebidas' },
]

const menuData: Record<CategoriaId, MenuItem[]> = {
  entradas: [
    {
      nombre: 'Guacamole Clásico',
      desc: 'Aguacate fresco, cilantro, cebolla morada y limón',
      precio: 120,
      img: 'https://images.unsplash.com/photo-1680992071073-cb1696ba8d3e?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      nombre: 'Sopa de Tortilla',
      desc: 'Caldo de jitomate con tiras de tortilla, crema y queso',
      precio: 95,
      img: 'https://plus.unsplash.com/premium_photo-1712678665724-7c3faa117a2d?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      nombre: 'Ceviche de Camarón',
      desc: 'Camarón fresco marinado en cítricos con jícama y pepino',
      precio: 145,
      img: 'https://plus.unsplash.com/premium_photo-1707648137279-ac428840539c?q=80&w=966&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      nombre: 'Tamal de Elote',
      desc: 'Tamal dulce de elote con crema y salsa verde',
      precio: 85,
      img: 'https://www.maricruzavalos.com/wp-content/uploads/2019/08/tamales_de_elote_dulces.jpg',
    },
  ],
  antojitos: [
    {
      nombre: 'Tacos al Pastor',
      desc: 'Cerdo marinado con achiote, piña asada y cilantro fresco',
      precio: 160,
      img: 'https://images.unsplash.com/photo-1660180750968-4fbc84789a96?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      nombre: 'Quesadillas de Huitlacoche',
      desc: 'Maíz azul rellena de huitlacoche, epazote y queso oaxaca',
      precio: 130,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg1YSO0Svz6KWR5T_fRCBc_0JaEhH0vBc05Kgtunh85HKZEUOBUqLSNIeN&s=10',
    },
    {
      nombre: 'Flautas de Pollo',
      desc: 'Tortillas doradas rellenas de pollo, crema y salsa verde',
      precio: 115,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyX18ut1mhQyijMgxooKj1Dofl6QDynTN7UBEiWs5sOG8opEdyjRZIcnA&s=10',
    },
    {
      nombre: 'Sopes de Picadillo',
      desc: 'Masa de maíz con frijoles, picadillo, crema y queso',
      precio: 125,
      img: 'https://i.ytimg.com/vi/dxjUdh81_MA/maxresdefault.jpg',
    },
  ],
  cortes: [],
  postres: [],
  bebidas: [],
}

export function Menu() {
  const [selected, setSelected] = useState<CategoriaId>('entradas')
  const items = menuData[selected]
  const isEmpty = items.length === 0

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="text-center">
        <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-soft-text">
          Nuestro Menú
        </h1>
        <p className="mt-2 text-sm font-sans font-light text-soft-muted">
          Platillos preparados con los ingredientes más frescos
        </p>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {categorias.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelected(cat.id)}
            className={`rounded-full px-5 py-2 text-sm font-sans font-normal transition-all duration-200 ${selected === cat.id
              ? 'bg-soft-text text-white'
              : 'border border-soft-border text-soft-text hover:border-soft-muted'
              }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {isEmpty ? (
        <div className="mt-20 text-center">
          <p className="text-sm font-sans font-light text-soft-muted">
            Próximamente disponibles
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.nombre}
              className="group rounded-2xl border border-soft-border bg-cover bg-center p-5 sm:p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
              style={{
                backgroundImage: `linear-gradient(rgba(247,246,243,0.30), rgba(247,246,243,0.30)), url(${woodTableBg})`,
              }}
            >
              <div className="overflow-hidden rounded-md aspect-[3/2]">
                <img
                  src={item.img}
                  alt={item.nombre}
                  className="h-full w-full object-cover brightness-[0.92] saturate-[0.7] transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="mt-5">
                <h3 className="font-serif text-2xl font-normal tracking-tight text-soft-text">
                  {item.nombre}
                </h3>
                <p className="mt-2 text-base font-sans font-light leading-relaxed text-soft-muted">
                  {item.desc}
                </p>
                <p className="mt-3 font-sans text-xl font-normal text-soft-text">
                  ${item.precio}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
