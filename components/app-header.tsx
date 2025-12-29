"use client"

import { RoleSwitcher } from "./role-switcher"
import type { UserRole } from "@/lib/types"

interface AppHeaderProps {
  currentRole: UserRole
  onRoleChange: (role: UserRole) => void
  isLoggedIn: boolean
}

export function AppHeader({ currentRole, onRoleChange, isLoggedIn }: AppHeaderProps) {
  if (!isLoggedIn) return null

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border max-w-full">
      <div className="flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <span className="text-xs font-bold text-primary">CT</span>
          </div>
          <span className="text-sm font-semibold text-foreground truncate">CORE TICKETS</span>
        </div>
        <RoleSwitcher currentRole={currentRole} onRoleChange={onRoleChange} />
      </div>
    </header>
  )
}
