"use client"

import { CalendarDays, MapPin, ChevronRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockEvents, formatCLP, type Event } from "@/lib/mock-data"

interface EventsListProps {
  onSelectEvent: (event: Event) => void
}

export function EventsList({ onSelectEvent }: EventsListProps) {
  const publishedEvents = mockEvents.filter((e) => e.status === "publicado" || e.status === "agotado")

  return (
    <div className="min-h-dvh px-4 pt-16 pb-24 max-w-full overflow-x-hidden">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-foreground">Próximos Eventos</h2>
        <p className="text-xs text-muted-foreground">Descubre fiestas techno en Chile</p>
      </div>

      <div className="space-y-3">
        {publishedEvents.map((event) => {
          const lowestPrice = Math.min(...event.tickets.map((t) => t.price))
          const isSoldOut = event.status === "agotado"

          return (
            <Card
              key={event.id}
              className="border-border bg-card overflow-hidden cursor-pointer transition-all hover:border-primary/50"
              onClick={() => onSelectEvent(event)}
            >
              <div className="relative">
                <div className="h-32 w-full">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                </div>

                {isSoldOut ? (
                  <Badge className="absolute left-3 top-3 bg-destructive/90 text-destructive-foreground text-[9px]">
                    AGOTADO
                  </Badge>
                ) : (
                  <Badge className="absolute left-3 top-3 bg-primary/90 text-primary-foreground text-[9px]">
                    <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-primary-foreground" />
                    EN VENTA
                  </Badge>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h3 className="text-base font-bold text-foreground truncate">{event.name}</h3>
                  <p className="text-[10px] text-muted-foreground truncate">{event.description}</p>
                </div>
              </div>

              <div className="p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                      <CalendarDays className="h-3 w-3 shrink-0 text-primary" />
                      <span className="truncate">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                      <MapPin className="h-3 w-3 shrink-0 text-primary" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-right">
                      <p className="text-[9px] text-muted-foreground">Desde</p>
                      <p className="text-xs font-bold text-primary">{formatCLP(lowestPrice)}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>

                {/* Lineup Preview */}
                <div className="mt-2 flex flex-wrap gap-1">
                  {event.lineup.slice(0, 3).map((artist) => (
                    <Badge
                      key={artist}
                      variant="outline"
                      className="border-border bg-muted/50 text-foreground text-[9px] px-1.5 py-0"
                    >
                      {artist}
                    </Badge>
                  ))}
                  {event.lineup.length > 3 && (
                    <Badge
                      variant="outline"
                      className="border-border bg-muted/50 text-muted-foreground text-[9px] px-1.5 py-0"
                    >
                      +{event.lineup.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
