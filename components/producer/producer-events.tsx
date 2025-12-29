"use client"

import { useState } from "react"
import { Plus, MoreVertical, Edit, Trash2, ChevronRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { mockEvents, type Event } from "@/lib/mock-data"

interface ProducerEventsProps {
  onCreateEvent: () => void
  onSelectEvent: (event: Event) => void
}

export function ProducerEvents({ onCreateEvent, onSelectEvent }: ProducerEventsProps) {
  const [events] = useState<Event[]>(mockEvents)

  const getStatusBadge = (status: Event["status"]) => {
    const styles = {
      borrador: "bg-muted text-muted-foreground",
      publicado: "bg-primary/20 text-primary",
      agotado: "bg-destructive/20 text-destructive",
      finalizado: "bg-muted text-muted-foreground",
    }
    const labels = {
      borrador: "Borrador",
      publicado: "Publicado",
      agotado: "Agotado",
      finalizado: "Finalizado",
    }
    return <Badge className={`${styles[status]} text-[10px] px-1.5`}>{labels[status]}</Badge>
  }

  return (
    <div className="min-h-dvh px-4 pt-16 pb-24 max-w-full overflow-x-hidden">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-lg font-bold text-foreground">Mis Eventos</h1>
          <p className="text-xs text-muted-foreground">Gestiona tus eventos</p>
        </div>
        <Button onClick={onCreateEvent} size="sm" className="bg-primary text-primary-foreground h-9 text-xs px-3">
          <Plus className="mr-1 h-3.5 w-3.5 shrink-0" />
          <span>Nuevo</span>
        </Button>
      </div>

      <div className="space-y-2">
        {events.map((event) => (
          <Card
            key={event.id}
            className="border-border bg-card overflow-hidden cursor-pointer transition-all hover:border-muted-foreground/50"
            onClick={() => onSelectEvent(event)}
          >
            <div className="flex">
              <div className="h-20 w-16 shrink-0">
                <img src={event.image || "/placeholder.svg"} alt={event.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 p-2.5 min-w-0">
                <div className="flex items-start justify-between gap-1">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                      <h4 className="text-xs font-semibold text-foreground truncate max-w-[100px]">{event.name}</h4>
                      {getStatusBadge(event.status)}
                    </div>
                    <p className="text-[10px] text-muted-foreground truncate">{event.date}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{event.location}</p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-9 w-9 p-0 text-muted-foreground shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-card border-border">
                      <DropdownMenuItem className="text-foreground text-xs">
                        <Edit className="mr-2 h-3.5 w-3.5" />
                        <span>Editar</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive text-xs">
                        <Trash2 className="mr-2 h-3.5 w-3.5" />
                        <span>Eliminar</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground">
                    {event.ticketsSold.toLocaleString("es-CL")} vendidos
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
