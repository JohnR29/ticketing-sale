"use client"

import { CalendarDays, MapPin, Clock, Users, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatCLP, type Event } from "@/lib/mock-data"

interface EventLandingProps {
  event: Event
  onBuyTickets: () => void
  onBack?: () => void
}

export function EventLanding({ event, onBuyTickets, onBack }: EventLandingProps) {
  const lowestPrice = Math.min(...event.tickets.map((t) => t.price))
  const isSoldOut = event.status === "agotado"
  const totalRemaining = event.tickets.reduce((sum, t) => sum + t.remaining, 0)
  const isLowStock = totalRemaining < 100 && !isSoldOut

  return (
    <div className="relative min-h-dvh max-w-full overflow-x-hidden">
      {/* Hero Image */}
      <div className="relative h-[50vh] w-full overflow-hidden">
        <img
          src={event.image || "/placeholder.svg"}
          alt={`Evento ${event.name}`}
          className="h-full w-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

        {onBack && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="absolute left-3 top-3 h-11 w-11 p-0 bg-background/50 backdrop-blur-sm rounded-full"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </Button>
        )}

        {isSoldOut ? (
          <Badge className="absolute right-3 top-3 border-none bg-destructive/20 text-destructive backdrop-blur-sm text-[10px]">
            AGOTADO
          </Badge>
        ) : isLowStock ? (
          <Badge className="absolute right-3 top-3 border-none bg-primary/20 text-primary backdrop-blur-sm text-[10px]">
            <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            ÚLTIMAS
          </Badge>
        ) : (
          <Badge className="absolute right-3 top-3 border-none bg-primary/20 text-primary backdrop-blur-sm text-[10px]">
            <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            EN VENTA
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="relative -mt-24 px-4 pb-24">
        <div className="space-y-4">
          {/* Event Title */}
          <div className="space-y-0.5">
            <h1 className="text-balance text-xl font-bold tracking-tight text-foreground">{event.name}</h1>
            <p className="text-xs text-muted-foreground">{event.description}</p>
          </div>

          {/* Event Details */}
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-foreground">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <CalendarDays className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">{event.date}</p>
                <p className="text-[10px] text-muted-foreground">Guarda la fecha</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-foreground">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <Clock className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium">{event.time}</p>
                <p className="text-[10px] text-muted-foreground">Horario</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-foreground">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">{event.location}</p>
                <p className="text-[10px] text-muted-foreground truncate">{event.city}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-foreground">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <Users className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium">{event.capacity.toLocaleString("es-CL")} personas</p>
                <p className="text-[10px] text-muted-foreground">Cupos limitados</p>
              </div>
            </div>
          </div>

          {/* Lineup Preview */}
          <div className="space-y-2">
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Line Up</h3>
            <div className="flex flex-wrap gap-1.5">
              {event.lineup.map((artist) => (
                <Badge
                  key={artist}
                  variant="outline"
                  className="border-border bg-muted/50 text-foreground text-[10px] px-2 py-0.5"
                >
                  {artist}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Buy Button */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-4 py-3 bg-background border-t border-border safe-area-bottom">
        <Button
          onClick={onBuyTickets}
          disabled={isSoldOut}
          className="w-full h-12 bg-primary text-sm font-semibold text-primary-foreground shadow-[0_0_30px_rgba(0,255,65,0.3)] transition-all hover:bg-primary/90 hover:shadow-[0_0_40px_rgba(0,255,65,0.5)] disabled:opacity-50 disabled:shadow-none"
        >
          <span className="truncate">
            {isSoldOut ? "Entradas Agotadas" : `Comprar — Desde ${formatCLP(lowestPrice)}`}
          </span>
        </Button>
      </div>
    </div>
  )
}
