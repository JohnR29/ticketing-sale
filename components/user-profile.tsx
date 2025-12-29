"use client"

import { User, Ticket, Settings, LogOut, ChevronRight, Bell, CreditCard, HelpCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface UserProfileProps {
  onViewTickets: () => void
}

export function UserProfile({ onViewTickets }: UserProfileProps) {
  const mockUser = {
    name: "Alejandro González",
    email: "alejandro@email.com",
    ticketsOwned: 3,
    eventsAttended: 12,
  }

  const menuItems = [
    { icon: Ticket, label: "Mis Entradas", action: onViewTickets, badge: "3" },
    { icon: Bell, label: "Notificaciones", action: () => {}, badge: "2" },
    { icon: CreditCard, label: "Métodos de Pago", action: () => {} },
    { icon: Settings, label: "Configuración", action: () => {} },
    { icon: HelpCircle, label: "Ayuda y Soporte", action: () => {} },
  ]

  return (
    <div className="min-h-dvh px-4 pt-16 pb-24 max-w-full overflow-x-hidden">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-foreground">Mi Perfil</h2>
        <p className="text-sm text-muted-foreground">Gestiona tu cuenta</p>
      </div>

      {/* User Card */}
      <Card className="mb-5 border-border bg-card p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/20 border border-primary/30">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold text-foreground truncate">{mockUser.name}</h3>
            <p className="text-xs text-muted-foreground truncate">{mockUser.email}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="shrink-0 h-9 px-3 border-border bg-transparent text-xs text-foreground"
          >
            <span>Editar</span>
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-muted/50 p-3 text-center">
            <p className="text-xl font-bold text-primary">{mockUser.ticketsOwned}</p>
            <p className="text-[10px] text-muted-foreground">Entradas Activas</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3 text-center">
            <p className="text-xl font-bold text-foreground">{mockUser.eventsAttended}</p>
            <p className="text-[10px] text-muted-foreground">Eventos Asistidos</p>
          </div>
        </div>
      </Card>

      {/* Menu Items */}
      <div className="space-y-2">
        {menuItems.map((item) => (
          <Card
            key={item.label}
            onClick={item.action}
            className="flex items-center justify-between border-border bg-card p-3.5 cursor-pointer transition-all hover:border-muted-foreground/50"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <item.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <span className="text-sm font-medium text-foreground truncate">{item.label}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {item.badge && (
                <Badge className="bg-primary/20 text-primary text-[10px] px-1.5 min-w-[20px] h-5">{item.badge}</Badge>
              )}
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          </Card>
        ))}
      </div>

      {/* Logout Button */}
      <div className="mt-6">
        <Button
          variant="outline"
          className="w-full h-12 border-destructive/30 bg-transparent text-sm font-medium text-destructive hover:bg-destructive/10"
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Cerrar Sesión</span>
        </Button>
      </div>
    </div>
  )
}
