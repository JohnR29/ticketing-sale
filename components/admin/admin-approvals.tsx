"use client"

import { useState } from "react"
import { CheckCircle, XCircle, Mail, Calendar, Building } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

interface PendingProducer {
  id: string
  name: string
  email: string
  company: string
  requestDate: string
  status: "pending" | "approved" | "rejected"
}

const mockPendingProducers: PendingProducer[] = [
  {
    id: "1",
    name: "Carlos Mendoza",
    email: "carlos@productora.cl",
    company: "Noche Electrónica",
    requestDate: "Hace 2 días",
    status: "pending",
  },
  {
    id: "2",
    name: "María González",
    email: "maria@beats.cl",
    company: "Beats Underground",
    requestDate: "Hace 3 días",
    status: "pending",
  },
  {
    id: "3",
    name: "Andrés Silva",
    email: "andres@rave.cl",
    company: "Rave Santiago",
    requestDate: "Hace 5 días",
    status: "pending",
  },
  {
    id: "4",
    name: "Paula Rojas",
    email: "paula@techno.cl",
    company: "Techno Colectivo",
    requestDate: "Hace 1 semana",
    status: "pending",
  },
  {
    id: "5",
    name: "Diego Fuentes",
    email: "diego@bass.cl",
    company: "Bass Nation",
    requestDate: "Hace 1 semana",
    status: "pending",
  },
]

export function AdminApprovals() {
  const [producers, setProducers] = useState(mockPendingProducers)
  const [loading, setLoading] = useState<string | null>(null)

  const handleApproval = (id: string, approved: boolean) => {
    setLoading(id)
    setTimeout(() => {
      setProducers(producers.filter((p) => p.id !== id))
      setLoading(null)
    }, 800)
  }

  return (
    <div className="min-h-dvh px-4 pt-16 pb-24 max-w-full overflow-x-hidden">
      <div className="mb-4">
        <h1 className="text-lg font-bold text-foreground">Aprobaciones</h1>
        <p className="text-xs text-muted-foreground">Productores pendientes de verificación</p>
      </div>

      {producers.length === 0 ? (
        <Card className="border-border bg-card p-6 text-center">
          <CheckCircle className="h-8 w-8 text-primary mx-auto mb-2" />
          <p className="text-xs text-muted-foreground">No hay solicitudes pendientes</p>
        </Card>
      ) : (
        <div className="space-y-2">
          {producers.map((producer) => (
            <Card key={producer.id} className="border-border bg-card p-3">
              {loading === producer.id ? (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-3/4 bg-muted" />
                  <Skeleton className="h-3 w-1/2 bg-muted" />
                  <Skeleton className="h-8 w-full bg-muted" />
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-foreground truncate">{producer.name}</h3>
                      <div className="flex items-center gap-1 text-muted-foreground mt-0.5">
                        <Building className="h-3 w-3 shrink-0" />
                        <span className="text-[10px] truncate">{producer.company}</span>
                      </div>
                    </div>
                    <Badge className="bg-yellow-500/20 text-yellow-500 text-[10px] shrink-0">
                      <span>Pendiente</span>
                    </Badge>
                  </div>

                  <div className="space-y-1 mb-3">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Mail className="h-3 w-3 shrink-0" />
                      <span className="text-[10px] truncate">{producer.email}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Calendar className="h-3 w-3 shrink-0" />
                      <span className="text-[10px]">{producer.requestDate}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleApproval(producer.id, false)}
                      className="flex-1 h-9 border-destructive/50 text-destructive hover:bg-destructive/10 text-xs"
                    >
                      <XCircle className="mr-1 h-3.5 w-3.5 shrink-0" />
                      <span>Rechazar</span>
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleApproval(producer.id, true)}
                      className="flex-1 h-9 bg-primary text-primary-foreground text-xs"
                    >
                      <CheckCircle className="mr-1 h-3.5 w-3.5 shrink-0" />
                      <span>Aprobar</span>
                    </Button>
                  </div>
                </>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
