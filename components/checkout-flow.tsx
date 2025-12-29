"use client"

import type React from "react"
import { useState } from "react"
import { CreditCard, Lock, ArrowLeft } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { formatCLP, type Event, type TicketTier } from "@/lib/mock-data"

interface CheckoutFlowProps {
  event: Event
  ticket: TicketTier
  onComplete: () => void
  onBack?: () => void
}

export function CheckoutFlow({ event, ticket, onComplete, onBack }: CheckoutFlowProps) {
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      onComplete()
    }, 2000)
  }

  const ticketPrice = ticket.price
  const serviceFee = Math.round(ticketPrice * 0.1)
  const total = ticketPrice + serviceFee

  return (
    <div className="min-h-dvh px-4 py-5 max-w-full overflow-x-hidden">
      <div className="mb-4 flex items-center gap-3">
        {onBack && (
          <Button variant="ghost" size="sm" onClick={onBack} className="h-11 w-11 p-0 shrink-0">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        )}
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-foreground">Checkout</h2>
          <p className="text-xs text-muted-foreground">Completa tu compra</p>
        </div>
      </div>

      {/* Order Summary */}
      <Card className="mb-4 border-border bg-card p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-medium text-foreground truncate">{ticket.name} × 1</p>
            <p className="text-[10px] text-muted-foreground truncate">{event.name}</p>
          </div>
          <p className="text-sm font-bold text-foreground shrink-0">{formatCLP(ticketPrice)}</p>
        </div>
        <div className="mt-2 border-t border-border pt-2">
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <span>Cargo por servicio</span>
            <span>{formatCLP(serviceFee)}</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-foreground">Total</span>
            <span className="text-base font-bold text-primary">{formatCLP(total)}</span>
          </div>
        </div>
      </Card>

      <form onSubmit={handleSubmit} className="space-y-4 pb-24">
        {/* Personal Info */}
        <div className="space-y-2.5">
          <h3 className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Información Personal
          </h3>
          <div className="space-y-2">
            <div className="space-y-1">
              <Label htmlFor="name" className="text-xs text-foreground">
                Nombre Completo
              </Label>
              <Input
                id="name"
                placeholder="Tu nombre"
                className="border-border bg-muted text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary h-11 text-sm"
                required
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="email" className="text-xs text-foreground">
                Correo Electrónico
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                className="border-border bg-muted text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary h-11 text-sm"
                required
              />
            </div>
          </div>
        </div>

        {/* Payment Section */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Datos de Pago</h3>
            <Badge variant="outline" className="border-border text-muted-foreground text-[9px]">
              <Lock className="mr-1 h-2.5 w-2.5" />
              Seguro
            </Badge>
          </div>

          <Card className="border-border bg-muted p-3">
            <div className="space-y-2.5">
              <div className="space-y-1">
                <Label htmlFor="card" className="text-xs text-foreground">
                  Número de Tarjeta
                </Label>
                <div className="relative">
                  <Input
                    id="card"
                    placeholder="4242 4242 4242 4242"
                    className="border-border bg-background pr-10 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary h-11 text-sm"
                    required
                  />
                  <CreditCard className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <Label htmlFor="expiry" className="text-xs text-foreground">
                    Vencimiento
                  </Label>
                  <Input
                    id="expiry"
                    placeholder="MM/AA"
                    className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary h-11 text-sm"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="cvc" className="text-xs text-foreground">
                    CVV
                  </Label>
                  <Input
                    id="cvc"
                    placeholder="123"
                    className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary h-11 text-sm"
                    required
                  />
                </div>
              </div>
            </div>
          </Card>

          <p className="text-center text-[9px] text-muted-foreground">Test: 4242 4242 4242 4242</p>
        </div>

        {/* Pay Button */}
        <div className="fixed bottom-0 left-0 right-0 z-40 px-4 py-3 bg-background border-t border-border safe-area-bottom">
          <Button
            type="submit"
            disabled={isProcessing}
            className="w-full h-12 bg-primary text-sm font-semibold text-primary-foreground shadow-[0_0_30px_rgba(0,255,65,0.3)] transition-all hover:bg-primary/90 hover:shadow-[0_0_40px_rgba(0,255,65,0.5)] disabled:opacity-50"
          >
            {isProcessing ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                <span>Procesando...</span>
              </span>
            ) : (
              <span>Pagar {formatCLP(total)}</span>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
