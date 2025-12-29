export interface Event {
  id: string
  name: string
  date: string
  time: string
  location: string
  city: string
  capacity: number
  image: string
  lineup: string[]
  description: string
  status: "borrador" | "publicado" | "agotado" | "finalizado"
  ticketsSold: number
  revenue: number
  tickets: TicketTier[]
}

export interface TicketTier {
  id: string
  name: string
  price: number
  description: string
  remaining: number
  total: number
  features: string[]
  popular?: boolean
}

export const mockEvents: Event[] = [
  {
    id: "core-underground",
    name: "CORE UNDERGROUND",
    date: "Sábado, 15 de Marzo 2025",
    time: "23:00 - 07:00",
    location: "Galpón Industrial 47",
    city: "Santiago, Chile",
    capacity: 2500,
    image: "/dark-techno-dj-rave-neon-lights-crowd-underground-.jpg",
    lineup: ["VØRTEX", "DARKWAVE", "NEURAL", "SUBSONIC", "ETHER"],
    description: "Una noche de techno puro",
    status: "publicado",
    ticketsSold: 1847,
    revenue: 68540000,
    tickets: [
      {
        id: "early-bird",
        name: "Preventa",
        price: 25000,
        description: "Entrada estándar, cantidad limitada",
        remaining: 12,
        total: 500,
        features: ["Entrada desde las 23:00", "Acceso áreas generales"],
      },
      {
        id: "general",
        name: "Venta General",
        price: 40000,
        description: "Entrada estándar",
        remaining: 234,
        total: 1500,
        features: ["Entrada desde las 23:00", "Acceso todas las áreas", "Guardarropía gratis"],
        popular: true,
      },
      {
        id: "vip",
        name: "Experiencia VIP",
        price: 85000,
        description: "Experiencia premium con beneficios",
        remaining: 45,
        total: 100,
        features: ["Entrada prioritaria", "Acceso lounge VIP", "2 tragos incluidos", "Merch exclusivo"],
      },
    ],
  },
  {
    id: "synth-wave-nights",
    name: "SYNTH WAVE NIGHTS",
    date: "Viernes, 28 de Marzo 2025",
    time: "22:00 - 05:00",
    location: "Club La Feria",
    city: "Santiago, Chile",
    capacity: 1200,
    image: "/synthwave-neon-retro-party-lights.jpg",
    lineup: ["NEON RIDER", "CHROME", "MIDNIGHT RUN"],
    description: "Retrowave & synthwave all night",
    status: "publicado",
    ticketsSold: 456,
    revenue: 15960000,
    tickets: [
      {
        id: "general",
        name: "Entrada General",
        price: 28000,
        description: "Acceso completo al evento",
        remaining: 544,
        total: 1000,
        features: ["Entrada desde las 22:00", "Acceso pista principal"],
        popular: true,
      },
      {
        id: "vip",
        name: "VIP Lounge",
        price: 55000,
        description: "Experiencia premium",
        remaining: 120,
        total: 200,
        features: ["Acceso VIP lounge", "1 trago incluido", "Vista privilegiada"],
      },
    ],
  },
  {
    id: "bass-dimension",
    name: "BASS DIMENSION",
    date: "Sábado, 12 de Abril 2025",
    time: "00:00 - 08:00",
    location: "Espacio Riesco",
    city: "Santiago, Chile",
    capacity: 5000,
    image: "/bass-music-festival-dark-stage-lights.jpg",
    lineup: ["SUBFOCUS", "DIMENSION", "NETSKY", "WILKINSON", "HYBRID MINDS"],
    description: "El festival de drum & bass más grande de Chile",
    status: "borrador",
    ticketsSold: 0,
    revenue: 0,
    tickets: [
      {
        id: "early-bird",
        name: "Preventa Especial",
        price: 35000,
        description: "Primeros 500 tickets",
        remaining: 500,
        total: 500,
        features: ["Entrada anticipada", "Acceso general"],
      },
      {
        id: "general",
        name: "Entrada General",
        price: 50000,
        description: "Acceso completo",
        remaining: 3500,
        total: 3500,
        features: ["Entrada general", "Acceso todas las áreas"],
        popular: true,
      },
      {
        id: "vip",
        name: "VIP Experience",
        price: 120000,
        description: "Lo mejor del evento",
        remaining: 1000,
        total: 1000,
        features: ["Fast pass entrada", "Área VIP exclusiva", "Open bar premium", "Meet & greet artistas"],
      },
    ],
  },
  {
    id: "minimal-sessions",
    name: "MINIMAL SESSIONS",
    date: "Domingo, 2 de Febrero 2025",
    time: "16:00 - 00:00",
    location: "Terraza Parque Arauco",
    city: "Santiago, Chile",
    capacity: 800,
    image: "/minimal-techno-outdoor-sunset-party.jpg",
    lineup: ["MICRO.DJ", "STATIC"],
    description: "Sesión íntima de minimal techno",
    status: "finalizado",
    ticketsSold: 800,
    revenue: 16000000,
    tickets: [
      {
        id: "general",
        name: "Entrada Única",
        price: 20000,
        description: "Acceso completo",
        remaining: 0,
        total: 800,
        features: ["Entrada desde las 16:00", "Terraza abierta"],
        popular: true,
      },
    ],
  },
]

export function formatCLP(amount: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount)
}
