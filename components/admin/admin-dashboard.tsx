"use client"

import { DollarSign, Users, Calendar, TrendingUp, Activity } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { formatCLP } from "@/lib/mock-data"

export function AdminDashboard() {
  const stats = {
    totalVolume: 245000000, // CLP
    activeProducers: 24,
    totalEvents: 47,
    pendingApprovals: 5,
    weeklyGrowth: 12.5,
  }

  return (
    <div className="min-h-dvh px-4 pt-16 pb-24 max-w-full overflow-x-hidden">
      <div className="mb-4">
        <h1 className="text-lg font-bold text-foreground">Super Admin</h1>
        <p className="text-xs text-muted-foreground">Estadísticas globales</p>
      </div>

      {/* Main Stats */}
      <Card className="border-primary/30 bg-gradient-to-br from-primary/10 to-transparent p-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
            <DollarSign className="h-6 w-6 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Volumen Total</p>
            <p className="text-xl font-bold text-foreground">{formatCLP(stats.totalVolume)}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <TrendingUp className="h-3 w-3 text-primary shrink-0" />
              <span className="text-[10px] text-primary">+{stats.weeklyGrowth}% esta semana</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <Card className="border-border bg-card p-3">
          <div className="flex items-center gap-2 mb-1">
            <Users className="h-4 w-4 text-primary shrink-0" />
            <span className="text-[10px] text-muted-foreground truncate">Productores</span>
          </div>
          <p className="text-lg font-bold text-foreground">{stats.activeProducers}</p>
          <p className="text-[10px] text-muted-foreground">activos</p>
        </Card>

        <Card className="border-border bg-card p-3">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="h-4 w-4 text-primary shrink-0" />
            <span className="text-[10px] text-muted-foreground truncate">Eventos</span>
          </div>
          <p className="text-lg font-bold text-foreground">{stats.totalEvents}</p>
          <p className="text-[10px] text-muted-foreground">publicados</p>
        </Card>
      </div>

      {/* Pending Approvals Alert */}
      <Card className="border-yellow-500/30 bg-yellow-500/5 p-3 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-yellow-500 shrink-0" />
            <span className="text-xs font-medium text-foreground">Aprobaciones Pendientes</span>
          </div>
          <span className="text-sm font-bold text-yellow-500">{stats.pendingApprovals}</span>
        </div>
      </Card>

      {/* Platform Health */}
      <Card className="border-border bg-card p-3">
        <h3 className="text-xs font-semibold text-foreground mb-3">Salud de la Plataforma</h3>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-muted-foreground">Uptime API</span>
              <span className="text-[10px] font-medium text-primary">99.9%</span>
            </div>
            <Progress value={99.9} className="h-1.5 bg-muted" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-muted-foreground">Pagos Exitosos</span>
              <span className="text-[10px] font-medium text-primary">98.2%</span>
            </div>
            <Progress value={98.2} className="h-1.5 bg-muted" />
          </div>
        </div>
      </Card>
    </div>
  )
}
