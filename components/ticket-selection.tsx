"use client"

import { useState } from "react"
import { Check, Zap, Crown, Sparkles, ArrowLeft } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatCLP, type Event, type TicketTier } from "@/lib/mock-data"

interface TicketSelectionProps {
  event: Event
  onCheckout: (ticket: TicketTier) => void
  onBack?: () => void
}

const tierIcons: Record<string, typeof Zap> = {
  "early-bird": Zap,
  general: Sparkles,
  vip: Crown,
}

export function TicketSelection({ event, onCheckout, onBack }: TicketSelectionProps) {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(
    event.tickets.find((t) => t.popular)?.id || event.tickets[0]?.id || null,
  )

  const selectedTier = event.tickets.find((t) => t.id === selectedTicket)

  return (
    <div className="min-h-dvh px-4 py-5 max-w-full overflow-x-hidden">
      <div className="mb-4 flex items-center gap-3">
        {onBack && (
          <Button variant="ghost" size="sm" onClick={onBack} className="h-11 w-11 p-0 shrink-0">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        )}
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-foreground truncate">Selecciona Entradas</h2>
          <p className="text-xs text-muted-foreground truncate">{event.name}</p>
        </div>
      </div>

      <div className="space-y-2.5 pb-24">
        {event.tickets.map((ticket) => {
          const isSelected = selectedTicket === ticket.id
          const remainingPercent = (ticket.remaining / ticket.total) * 100
          const isLow = remainingPercent < 15
          const isSoldOut = ticket.remaining === 0
          const IconComponent = tierIcons[ticket.id] || Sparkles

          return (
            <Card
              key={ticket.id}
              onClick={() => !isSoldOut && setSelectedTicket(ticket.id)}
              className={`relative border-2 bg-card p-3 transition-all duration-200 ${
                isSoldOut
                  ? "cursor-not-allowed opacity-60 border-border"
                  : isSelected
                    ? "cursor-pointer border-primary shadow-[0_0_20px_rgba(0,255,65,0.2)]"
                    : "cursor-pointer border-border hover:border-muted-foreground/50"
              }`}
            >
              {ticket.popular && !isSoldOut && (
                <Badge className="absolute -top-2 right-3 border-none bg-primary text-primary-foreground text-[9px] px-1.5">
                  POPULAR
                </Badge>
              )}

              {isSoldOut && (
                <Badge className="absolute -top-2 right-3 border-none bg-destructive text-destructive-foreground text-[9px] px-1.5">
                  AGOTADO
                </Badge>
              )}

              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      isSelected ? "bg-primary/20" : "bg-muted"
                    }`}
                  >
                    <IconComponent className={`h-4 w-4 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold text-foreground truncate">{ticket.name}</h3>
                    <p className="text-[10px] text-muted-foreground truncate">{ticket.description}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-foreground">{formatCLP(ticket.price)}</p>
                </div>
              </div>

              {/* Features */}
              <div className="mt-2.5 space-y-0.5">
                {ticket.features.slice(0, 2).map((feature) => (
                  <div key={feature} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                    <Check className="h-3 w-3 shrink-0 text-primary" />
                    <span className="truncate">{feature}</span>
                  </div>
                ))}
                {ticket.features.length > 2 && (
                  <p className="text-[10px] text-muted-foreground pl-4">+{ticket.features.length - 2} más</p>
                )}
              </div>

              {/* Remaining Progress Bar */}
              <div className="mt-2.5 space-y-1">
                <div className="flex items-center justify-between text-[9px]">
                  <span className={isLow || isSoldOut ? "text-destructive" : "text-muted-foreground"}>
                    {ticket.remaining} disponibles
                  </span>
                  <span className="text-muted-foreground">{ticket.total} total</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isLow || isSoldOut ? "bg-destructive" : "bg-primary"
                    }`}
                    style={{ width: `${remainingPercent}%` }}
                  />
                </div>
              </div>

              {/* Selection Indicator */}
              {isSelected && !isSoldOut && (
                <div className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </div>
              )}
            </Card>
          )
        })}
      </div>

      {/* Proceed Button */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-4 py-3 bg-background border-t border-border safe-area-bottom">
        <Button
          onClick={() => selectedTier && onCheckout(selectedTier)}
          disabled={!selectedTicket || !selectedTier || selectedTier.remaining === 0}
          className="w-full h-12 bg-primary text-sm font-semibold text-primary-foreground shadow-[0_0_30px_rgba(0,255,65,0.3)] transition-all hover:bg-primary/90 hover:shadow-[0_0_40px_rgba(0,255,65,0.5)] disabled:opacity-50 disabled:shadow-none"
        >
          <span>Continuar al Pago</span>
        </Button>
      </div>
    </div>
  )
}
