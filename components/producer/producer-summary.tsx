"use client"

import { DollarSign, Ticket, TrendingUp, Users, CreditCard, CheckCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { formatCLP } from "@/lib/mock-data"

export function ProducerSummary() {
  // Mock stats as specified: $12,450 total, 450/500 tickets, 2 active
  const stats = {
    totalRevenue: 12450000, // CLP equivalent
    ticketsSold: 450,
    totalCapacity: 500,
    activeEvents: 2,
    liveCheckins: 127,
  }

  const ticketPercentage = (stats.ticketsSold / stats.totalCapacity) * 100

  return (
    <div className="min-h-dvh px-4 pt-16 pb-24 max-w-full overflow-x-hidden">
      <div className="mb-4">
        <h1 className="text-lg font-bold text-foreground">Panel Productor</h1>
        <p className="text-xs text-muted-foreground">Resumen de tu cuenta</p>
      </div>

      {/* Stripe Status Badge */}
      <Card className="border-primary/30 bg-primary/5 p-3 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-primary shrink-0" />
            <span className="text-xs font-medium text-foreground">Stripe</span>
          </div>
          <Badge className="bg-primary/20 text-primary text-[10px] px-2">
            <CheckCircle className="h-3 w-3 mr-1" />
            <span>Conectado</span>
          </Badge>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <Card className="border-border bg-card p-3">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign className="h-4 w-4 text-primary shrink-0" />
            <span className="text-[10px] text-muted-foreground truncate">Ventas Totales</span>
          </div>
          <p className="text-base font-bold text-foreground">{formatCLP(stats.totalRevenue)}</p>
        </Card>

        <Card className="border-border bg-card p-3">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="h-4 w-4 text-primary shrink-0" />
            <span className="text-[10px] text-muted-foreground truncate">Eventos Activos</span>
          </div>
          <p className="text-base font-bold text-foreground">{stats.activeEvents}</p>
        </Card>
      </div>

      {/* Tickets Progress */}
      <Card className="border-border bg-card p-3 mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Ticket className="h-4 w-4 text-primary shrink-0" />
            <span className="text-xs font-medium text-foreground">Entradas Vendidas</span>
          </div>
          <span className="text-xs font-bold text-primary">
            {stats.ticketsSold}/{stats.totalCapacity}
          </span>
        </div>
        <Progress value={ticketPercentage} className="h-2 bg-muted" />
        <p className="text-[10px] text-muted-foreground mt-1.5">{ticketPercentage.toFixed(0)}% vendido</p>
      </Card>

      {/* Live Check-ins */}
      <Card className="border-border bg-card p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary shrink-0" />
            <span className="text-xs font-medium text-foreground">Check-ins en Vivo</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-sm font-bold text-foreground">{stats.liveCheckins}</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
