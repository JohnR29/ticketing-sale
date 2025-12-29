"use client"

import { CalendarDays, MapPin, Clock, User, Share2, Download, ArrowLeft } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Event, TicketTier } from "@/lib/mock-data"

interface DigitalTicketProps {
  event: Event
  ticket: TicketTier
  isUsed: boolean
  onToggleUsed: () => void
  onBack?: () => void
}

export function DigitalTicket({ event, ticket, isUsed, onToggleUsed, onBack }: DigitalTicketProps) {
  return (
    <div className="min-h-dvh px-4 pt-16 pb-24 max-w-full overflow-x-hidden">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {onBack && (
            <Button variant="ghost" size="sm" onClick={onBack} className="h-9 w-9 p-0 shrink-0 -ml-2">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-foreground">Mi Entrada</h2>
            <p className="text-xs text-muted-foreground">Muestra esto en la entrada</p>
          </div>
        </div>
        <Badge
          className={`text-[9px] shrink-0 ${isUsed ? "bg-destructive/20 text-destructive" : "bg-primary/20 text-primary"}`}
        >
          {isUsed ? "USADA" : "VÁLIDA"}
        </Badge>
      </div>

      {/* Main Ticket Card */}
      <Card className="relative overflow-hidden border-border bg-card">
        {/* Used Overlay */}
        {isUsed && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/90 backdrop-blur-sm">
            <div className="text-center px-4">
              <div className="mb-2 text-2xl font-bold text-destructive">ESCANEADA</div>
              <p className="text-xs text-muted-foreground">Esta entrada ya fue utilizada</p>
              <p className="text-[10px] text-muted-foreground">15 Mar 2025, 23:47</p>
            </div>
          </div>
        )}

        {/* Ticket Header */}
        <div className="border-b border-dashed border-border bg-muted/30 p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[9px] font-medium uppercase tracking-wider text-primary">{ticket.name}</p>
              <h3 className="text-base font-bold text-foreground truncate">{event.name}</h3>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[9px] text-muted-foreground">Orden #</p>
              <p className="font-mono text-[10px] font-medium text-foreground">CU-2025-0847</p>
            </div>
          </div>
        </div>

        {/* QR Code */}
        <div className="flex items-center justify-center p-4">
          <div className={`rounded-xl bg-foreground p-2.5 ${!isUsed ? "qr-pulse" : ""}`}>
            <svg viewBox="0 0 100 100" className="h-32 w-32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="100" height="100" fill="white" />
              <rect x="10" y="10" width="25" height="25" fill="#050505" />
              <rect x="13" y="13" width="19" height="19" fill="white" />
              <rect x="16" y="16" width="13" height="13" fill="#050505" />
              <rect x="65" y="10" width="25" height="25" fill="#050505" />
              <rect x="68" y="13" width="19" height="19" fill="white" />
              <rect x="71" y="16" width="13" height="13" fill="#050505" />
              <rect x="10" y="65" width="25" height="25" fill="#050505" />
              <rect x="13" y="68" width="19" height="19" fill="white" />
              <rect x="16" y="71" width="13" height="13" fill="#050505" />
              <rect x="40" y="10" width="5" height="5" fill="#050505" />
              <rect x="50" y="10" width="5" height="5" fill="#050505" />
              <rect x="40" y="20" width="5" height="5" fill="#050505" />
              <rect x="45" y="15" width="5" height="5" fill="#050505" />
              <rect x="40" y="40" width="5" height="5" fill="#050505" />
              <rect x="45" y="45" width="5" height="5" fill="#050505" />
              <rect x="50" y="40" width="5" height="5" fill="#050505" />
              <rect x="55" y="45" width="5" height="5" fill="#050505" />
              <rect x="40" y="50" width="5" height="5" fill="#050505" />
              <rect x="50" y="55" width="5" height="5" fill="#050505" />
              <rect x="10" y="40" width="5" height="5" fill="#050505" />
              <rect x="20" y="45" width="5" height="5" fill="#050505" />
              <rect x="15" y="50" width="5" height="5" fill="#050505" />
              <rect x="25" y="40" width="5" height="5" fill="#050505" />
              <rect x="65" y="40" width="5" height="5" fill="#050505" />
              <rect x="75" y="45" width="5" height="5" fill="#050505" />
              <rect x="70" y="50" width="5" height="5" fill="#050505" />
              <rect x="80" y="55" width="5" height="5" fill="#050505" />
              <rect x="85" y="45" width="5" height="5" fill="#050505" />
              <rect x="40" y="65" width="5" height="5" fill="#050505" />
              <rect x="45" y="70" width="5" height="5" fill="#050505" />
              <rect x="55" y="65" width="5" height="5" fill="#050505" />
              <rect x="50" y="75" width="5" height="5" fill="#050505" />
              <rect x="65" y="65" width="5" height="5" fill="#050505" />
              <rect x="70" y="70" width="5" height="5" fill="#050505" />
              <rect x="80" y="65" width="5" height="5" fill="#050505" />
              <rect x="75" y="75" width="5" height="5" fill="#050505" />
              <rect x="85" y="70" width="5" height="5" fill="#050505" />
              <rect x="65" y="80" width="5" height="5" fill="#050505" />
              <rect x="75" y="85" width="5" height="5" fill="#050505" />
              <rect x="85" y="80" width="5" height="5" fill="#050505" />
              <rect x="80" y="90" width="5" height="5" fill="#050505" />
            </svg>
          </div>
        </div>

        {/* Ticket Details */}
        <div className="space-y-1.5 border-t border-dashed border-border p-3">
          <div className="flex items-center gap-2">
            <User className="h-3 w-3 shrink-0 text-primary" />
            <span className="text-[10px] text-foreground truncate">Alejandro González</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-3 w-3 shrink-0 text-primary" />
            <span className="text-[10px] text-foreground truncate">{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3 shrink-0 text-primary" />
            <span className="text-[10px] text-foreground">{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 shrink-0 text-primary" />
            <span className="text-[10px] text-foreground truncate">{event.location}</span>
          </div>
        </div>

        {/* Ticket Footer */}
        <div className="border-t border-border bg-muted/30 p-2.5">
          <div className="flex items-center justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 border-border text-foreground bg-transparent h-10 text-xs px-2"
            >
              <Share2 className="mr-1.5 h-3.5 w-3.5 shrink-0" />
              <span>Compartir</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 border-border text-foreground bg-transparent h-10 text-xs px-2"
            >
              <Download className="mr-1.5 h-3.5 w-3.5 shrink-0" />
              <span>Guardar</span>
            </Button>
          </div>
        </div>
      </Card>

      {/* Toggle Used State (Demo) */}
      <div className="mt-4">
        <Button
          onClick={onToggleUsed}
          variant="outline"
          className="w-full h-11 border-border text-muted-foreground bg-transparent text-xs"
        >
          <span>{isUsed ? "Reiniciar Entrada (Demo)" : "Marcar como Escaneada (Demo)"}</span>
        </Button>
      </div>
    </div>
  )
}
