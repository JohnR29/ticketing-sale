"use client"

import { useState } from "react"
import { Calendar, MapPin, ChevronRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockEvents, type Event, type TicketTier } from "@/lib/mock-data"

interface TicketWalletProps {
  onViewTicket: (event: Event, ticket: TicketTier) => void
}

// Mock purchased tickets
const mockPurchasedTickets = [
  { eventId: "core-underground", ticketId: "general", purchaseDate: "2025-01-15", status: "active" as const },
  { eventId: "synth-wave-nights", ticketId: "vip", purchaseDate: "2025-01-20", status: "active" as const },
  { eventId: "minimal-sessions", ticketId: "general", purchaseDate: "2024-12-01", status: "past" as const },
]

export function TicketWallet({ onViewTicket }: TicketWalletProps) {
  const [tab, setTab] = useState("active")

  const getTicketsByStatus = (status: "active" | "past") =>
    mockPurchasedTickets
      .filter((t) => t.status === status)
      .map((t) => {
        const event = mockEvents.find((e) => e.id === t.eventId)
        const ticket = event?.tickets.find((tk) => tk.id === t.ticketId)
        return { ...t, event, ticket }
      })
      .filter((t) => t.event && t.ticket)

  const activeTickets = getTicketsByStatus("active")
  const pastTickets = getTicketsByStatus("past")

  return (
    <div className="min-h-dvh px-4 pt-16 pb-24 max-w-full overflow-x-hidden">
      <div className="mb-4">
        <h1 className="text-lg font-bold text-foreground">Mis Entradas</h1>
        <p className="text-xs text-muted-foreground">Tu billetera de tickets</p>
      </div>

      <Tabs defaultValue="active" value={tab} onValueChange={setTab}>
        <TabsList className="grid w-full grid-cols-2 bg-muted h-10 mb-4">
          <TabsTrigger value="active" className="text-xs data-[state=active]:bg-card">
            <span>Activas ({activeTickets.length})</span>
          </TabsTrigger>
          <TabsTrigger value="past" className="text-xs data-[state=active]:bg-card">
            <span>Pasadas ({pastTickets.length})</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-3 mt-0">
          {activeTickets.length === 0 ? (
            <Card className="border-border bg-card p-6 text-center">
              <p className="text-xs text-muted-foreground">No tienes entradas activas</p>
            </Card>
          ) : (
            activeTickets.map((item, idx) => (
              <Card
                key={idx}
                className="border-border bg-card overflow-hidden cursor-pointer transition-all hover:border-primary/50"
                onClick={() => item.event && item.ticket && onViewTicket(item.event, item.ticket)}
              >
                <div className="flex">
                  <div className="h-24 w-20 shrink-0 relative">
                    <img
                      src={item.event?.image || "/placeholder.svg"}
                      alt={item.event?.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/50" />
                  </div>
                  <div className="flex-1 p-3 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-foreground truncate">{item.event?.name}</h3>
                        <p className="text-[10px] text-primary font-medium truncate">{item.ticket?.name}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                    </div>
                    <div className="mt-2 space-y-0.5">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Calendar className="h-3 w-3 shrink-0" />
                        <span className="text-[10px] truncate">{item.event?.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="text-[10px] truncate">{item.event?.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-3 mt-0">
          {pastTickets.length === 0 ? (
            <Card className="border-border bg-card p-6 text-center">
              <p className="text-xs text-muted-foreground">No tienes entradas pasadas</p>
            </Card>
          ) : (
            pastTickets.map((item, idx) => (
              <Card key={idx} className="border-border bg-card overflow-hidden opacity-60">
                <div className="flex">
                  <div className="h-20 w-16 shrink-0 relative grayscale">
                    <img
                      src={item.event?.image || "/placeholder.svg"}
                      alt={item.event?.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 p-3 min-w-0">
                    <h3 className="text-xs font-bold text-foreground truncate">{item.event?.name}</h3>
                    <p className="text-[10px] text-muted-foreground truncate">{item.event?.date}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">Evento finalizado</p>
                  </div>
                </div>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
