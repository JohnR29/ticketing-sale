"use client"

import { Calendar, User, LayoutDashboard, Users, Scan, Wallet } from "lucide-react"
import type { UserRole, ViewType } from "@/lib/types"

interface BottomNavProps {
  currentView: ViewType
  currentRole: UserRole
  onViewChange: (view: ViewType) => void
}

export function BottomNav({ currentView, currentRole, onViewChange }: BottomNavProps) {
  const navItems = {
    fan: [
      { id: "events" as ViewType, icon: Calendar, label: "Eventos" },
      { id: "wallet" as ViewType, icon: Wallet, label: "Mis Entradas" },
      { id: "profile" as ViewType, icon: User, label: "Perfil" },
    ],
    producer: [
      { id: "producer-dashboard" as ViewType, icon: LayoutDashboard, label: "Resumen" },
      { id: "producer-events" as ViewType, icon: Calendar, label: "Eventos" },
      { id: "scanner" as ViewType, icon: Scan, label: "Scanner" },
    ],
    admin: [
      { id: "admin-dashboard" as ViewType, icon: LayoutDashboard, label: "Stats" },
      { id: "admin-approvals" as ViewType, icon: Users, label: "Aprobaciones" },
      { id: "profile" as ViewType, icon: User, label: "Perfil" },
    ],
  }

  const items = navItems[currentRole]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-xl safe-area-bottom max-w-full overflow-x-hidden">
      <div className="mx-auto flex max-w-md items-center justify-around px-2 py-2">
        {items.map((item) => {
          const isActive = currentView === item.id
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-lg px-3 py-2 min-h-[44px] min-w-[44px] transition-all duration-200 ${
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <item.icon
                className={`h-5 w-5 transition-all duration-200 ${
                  isActive ? "drop-shadow-[0_0_8px_rgba(0,255,65,0.6)]" : ""
                }`}
              />
              <span className="text-[10px] font-medium truncate max-w-[60px]">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
