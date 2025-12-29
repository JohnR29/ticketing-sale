"use client"

import { ChevronDown, User, Briefcase, Shield } from "lucide-react"
import type { UserRole } from "@/lib/types"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

interface RoleSwitcherProps {
  currentRole: UserRole
  onRoleChange: (role: UserRole) => void
}

export function RoleSwitcher({ currentRole, onRoleChange }: RoleSwitcherProps) {
  const roles = [
    { id: "fan" as UserRole, label: "Fan", icon: User },
    { id: "producer" as UserRole, label: "Productor", icon: Briefcase },
    { id: "admin" as UserRole, label: "Admin", icon: Shield },
  ]

  const currentRoleData = roles.find((r) => r.id === currentRole) || roles[0]
  const Icon = currentRoleData.icon

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="h-9 border-border bg-card text-foreground text-xs px-2 gap-1">
          <Icon className="h-3.5 w-3.5 text-primary shrink-0" />
          <span className="truncate max-w-[60px]">{currentRoleData.label}</span>
          <ChevronDown className="h-3 w-3 shrink-0 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-card border-border w-40">
        {roles.map((role) => {
          const RoleIcon = role.icon
          return (
            <DropdownMenuItem
              key={role.id}
              onClick={() => onRoleChange(role.id)}
              className={`text-xs gap-2 ${currentRole === role.id ? "text-primary" : "text-foreground"}`}
            >
              <RoleIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{role.label}</span>
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
