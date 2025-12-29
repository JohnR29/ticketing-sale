"use client"

import { useState } from "react"
import { Check, X, Clock, Scan } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const mockCheckins = [
  { id: 1, name: "Marco Vega", ticket: "VIP", time: "23:47", status: "success" },
  { id: 2, name: "Sofía Chen", ticket: "General", time: "23:45", status: "success" },
  { id: 3, name: "Desconocido", ticket: "Inválida", time: "23:43", status: "failed" },
  { id: 4, name: "José Muñoz", ticket: "Preventa", time: "23:41", status: "success" },
  { id: 5, name: "Ana Schmidt", ticket: "General", time: "23:38", status: "success" },
]

export function AdminScanner() {
  const [isScanning] = useState(true)

  return (
    <div className="min-h-dvh px-4 pt-16 pb-24 max-w-full overflow-x-hidden">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-foreground">Escáner</h2>
          <p className="text-xs text-muted-foreground">Vista de check-in admin</p>
        </div>
        <Badge className="bg-primary/20 text-primary text-[9px] shrink-0">
          <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
          EN VIVO
        </Badge>
      </div>

      {/* Camera Viewfinder */}
      <Card className="relative mb-4 aspect-square overflow-hidden border-border bg-muted">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Scan className="mx-auto mb-2 h-10 w-10 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Visor de cámara</p>
            <p className="text-[10px] text-muted-foreground">Apunta al código QR</p>
          </div>
        </div>

        {/* Scanner Frame */}
        <div className="absolute inset-6">
          <div className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-primary" />
          <div className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-primary" />
          <div className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-primary" />
          <div className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-primary" />
        </div>

        {/* Scanning Line */}
        {isScanning && (
          <div className="absolute left-6 right-6 h-0.5 bg-primary shadow-[0_0_10px_rgba(0,255,65,0.8)] scanner-line" />
        )}
      </Card>

      {/* Stats Bar */}
      <div className="mb-4 grid grid-cols-3 gap-2">
        <Card className="border-border bg-card p-2 text-center">
          <p className="text-lg font-bold text-primary">847</p>
          <p className="text-[9px] text-muted-foreground">Ingresados</p>
        </Card>
        <Card className="border-border bg-card p-2 text-center">
          <p className="text-lg font-bold text-foreground">1.653</p>
          <p className="text-[9px] text-muted-foreground">Restantes</p>
        </Card>
        <Card className="border-border bg-card p-2 text-center">
          <p className="text-lg font-bold text-destructive">12</p>
          <p className="text-[9px] text-muted-foreground">Inválidas</p>
        </Card>
      </div>

      {/* Recent Check-ins */}
      <div className="space-y-2">
        <h3 className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Check-ins Recientes
        </h3>
        {mockCheckins.map((checkin) => (
          <Card
            key={checkin.id}
            className={`flex items-center justify-between border-border bg-card p-2.5 ${
              checkin.status === "failed" ? "border-destructive/30" : ""
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  checkin.status === "success" ? "bg-primary/20" : "bg-destructive/20"
                }`}
              >
                {checkin.status === "success" ? (
                  <Check className="h-3.5 w-3.5 text-primary" />
                ) : (
                  <X className="h-3.5 w-3.5 text-destructive" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-foreground truncate">{checkin.name}</p>
                <p className="text-[9px] text-muted-foreground">{checkin.ticket}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[9px] text-muted-foreground shrink-0">
              <Clock className="h-3 w-3" />
              {checkin.time}
            </div>
          </Card>
        ))}
      </div>

      {/* Manual Entry Button */}
      <div className="mt-4">
        <Button
          variant="outline"
          className="w-full h-11 border-border text-foreground hover:bg-muted bg-transparent text-xs"
        >
          <span>Ingresar Código Manual</span>
        </Button>
      </div>
    </div>
  )
}
