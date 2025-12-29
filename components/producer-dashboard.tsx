"use client"

import { useState } from "react"
import {
  Plus,
  Calendar,
  MapPin,
  Users,
  Music,
  Clock,
  ImageIcon,
  Save,
  Eye,
  ChevronRight,
  TrendingUp,
  Ticket,
  DollarSign,
  MoreVertical,
  Edit,
  Trash2,
  ArrowLeft,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { mockEvents, formatCLP, type Event } from "@/lib/mock-data"

type DashboardView = "list" | "create" | "edit"

interface ProducerDashboardProps {
  onSelectEvent?: (eventId: string) => void
  onBack?: () => void
}

export function ProducerDashboard({ onSelectEvent, onBack }: ProducerDashboardProps) {
  const [view, setView] = useState<DashboardView>("list")
  const [events] = useState<Event[]>(mockEvents)

  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    location: "",
    city: "",
    capacity: "",
    description: "",
    lineup: "",
  })

  const [ticketTiers, setTicketTiers] = useState([
    { name: "Preventa", price: "", quantity: "", description: "" },
    { name: "Venta General", price: "", quantity: "", description: "" },
  ])

  const totalRevenue = 12450000 // ~$12,450 USD in CLP
  const totalTickets = 450
  const totalCapacity = 500
  const activeEvents = 2

  const getStatusBadge = (status: Event["status"]) => {
    const styles = {
      borrador: "bg-muted text-muted-foreground",
      publicado: "bg-primary/20 text-primary",
      agotado: "bg-destructive/20 text-destructive",
      finalizado: "bg-muted text-muted-foreground",
    }
    const labels = {
      borrador: "Borrador",
      publicado: "Publicado",
      agotado: "Agotado",
      finalizado: "Finalizado",
    }
    return <Badge className={`${styles[status]} text-[10px] px-1.5`}>{labels[status]}</Badge>
  }

  const addTicketTier = () => {
    setTicketTiers([...ticketTiers, { name: "", price: "", quantity: "", description: "" }])
  }

  const removeTicketTier = (index: number) => {
    setTicketTiers(ticketTiers.filter((_, i) => i !== index))
  }

  if (view === "create") {
    return (
      <div className="min-h-dvh px-4 py-5 pb-28 max-w-full overflow-x-hidden">
        <div className="mb-5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-foreground truncate">Crear Evento</h2>
            <p className="text-xs text-muted-foreground">Completa los detalles</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setView("list")}
            className="text-muted-foreground h-11 px-3 text-xs shrink-0"
          >
            <span>Cancelar</span>
          </Button>
        </div>

        <form className="space-y-5">
          {/* Basic Info */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Información Básica</h3>

            <div className="space-y-1.5">
              <Label className="text-xs text-foreground">Nombre del Evento</Label>
              <Input
                placeholder="Ej: CORE UNDERGROUND"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border-border bg-muted text-foreground placeholder:text-muted-foreground h-11 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-foreground">Descripción</Label>
              <Textarea
                placeholder="Describe tu evento..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="border-border bg-muted text-foreground placeholder:text-muted-foreground min-h-[70px] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <Label className="text-xs text-foreground">Fecha</Label>
                <div className="relative">
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="border-border bg-muted text-foreground h-11 pl-9 text-sm"
                  />
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-foreground">Hora</Label>
                <div className="relative">
                  <Input
                    placeholder="23:00"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="border-border bg-muted text-foreground placeholder:text-muted-foreground h-11 pl-9 text-sm"
                  />
                  <Clock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ubicación</h3>

            <div className="space-y-1.5">
              <Label className="text-xs text-foreground">Venue / Lugar</Label>
              <div className="relative">
                <Input
                  placeholder="Nombre del lugar"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="border-border bg-muted text-foreground placeholder:text-muted-foreground h-11 pl-9 text-sm"
                />
                <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <Label className="text-xs text-foreground">Ciudad</Label>
                <Input
                  placeholder="Santiago"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="border-border bg-muted text-foreground placeholder:text-muted-foreground h-11 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-foreground">Capacidad</Label>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="2500"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                    className="border-border bg-muted text-foreground placeholder:text-muted-foreground h-11 pl-9 text-sm"
                  />
                  <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
            </div>
          </div>

          {/* Lineup */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Line Up</h3>
            <div className="space-y-1.5">
              <Label className="text-xs text-foreground">Artistas</Label>
              <div className="relative">
                <Input
                  placeholder="DJ 1, DJ 2, DJ 3"
                  value={formData.lineup}
                  onChange={(e) => setFormData({ ...formData, lineup: e.target.value })}
                  className="border-border bg-muted text-foreground placeholder:text-muted-foreground h-11 pl-9 text-sm"
                />
                <Music className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>
              <p className="text-[10px] text-muted-foreground">Separa con comas</p>
            </div>
          </div>

          {/* Event Image */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Imagen</h3>
            <Card className="border-dashed border-border bg-muted/50 p-5">
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-muted">
                  <ImageIcon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground">Subir Imagen</p>
                  <p className="text-[10px] text-muted-foreground">PNG, JPG hasta 5MB</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-1 border-border text-foreground bg-transparent h-9 text-xs px-3"
                >
                  <span>Seleccionar</span>
                </Button>
              </div>
            </Card>
          </div>

          {/* Ticket Tiers */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Entradas</h3>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={addTicketTier}
                className="text-primary text-xs h-9 px-2"
              >
                <Plus className="mr-1 h-3 w-3" />
                <span>Agregar</span>
              </Button>
            </div>

            <div className="space-y-2">
              {ticketTiers.map((tier, index) => (
                <Card key={index} className="border-border bg-card p-3">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <Input
                      placeholder="Nombre"
                      value={tier.name}
                      onChange={(e) => {
                        const updated = [...ticketTiers]
                        updated[index].name = e.target.value
                        setTicketTiers(updated)
                      }}
                      className="border-border bg-muted text-foreground placeholder:text-muted-foreground h-9 text-xs font-medium"
                    />
                    {ticketTiers.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeTicketTier(index)}
                        className="text-destructive h-9 w-9 p-0 shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-[10px] text-muted-foreground">Precio (CLP)</Label>
                      <Input
                        type="number"
                        placeholder="25000"
                        value={tier.price}
                        onChange={(e) => {
                          const updated = [...ticketTiers]
                          updated[index].price = e.target.value
                          setTicketTiers(updated)
                        }}
                        className="border-border bg-muted text-foreground placeholder:text-muted-foreground h-9 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] text-muted-foreground">Cantidad</Label>
                      <Input
                        type="number"
                        placeholder="500"
                        value={tier.quantity}
                        onChange={(e) => {
                          const updated = [...ticketTiers]
                          updated[index].quantity = e.target.value
                          setTicketTiers(updated)
                        }}
                        className="border-border bg-muted text-foreground placeholder:text-muted-foreground h-9 text-xs"
                      />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="fixed bottom-0 left-0 right-0 z-40 flex gap-2 px-4 py-3 bg-background border-t border-border safe-area-bottom">
            <Button
              type="button"
              variant="outline"
              className="flex-1 border-border text-foreground bg-card h-11 text-xs px-2"
            >
              <Save className="mr-1 h-4 w-4 shrink-0" />
              <span className="truncate">Borrador</span>
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary text-primary-foreground h-11 text-xs px-2 shadow-[0_0_20px_rgba(0,255,65,0.3)]"
            >
              <Eye className="mr-1 h-4 w-4 shrink-0" />
              <span className="truncate">Publicar</span>
            </Button>
          </div>
        </form>
      </div>
    )
  }

  // Events List View
  return (
    <div className="min-h-dvh px-4 py-5 pb-24 max-w-full overflow-x-hidden">
      <div className="mb-5 flex items-center gap-3">
        {onBack && (
          <Button variant="ghost" size="sm" onClick={onBack} className="h-11 w-11 p-0 shrink-0">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        )}
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-foreground truncate">Panel Productor</h2>
          <p className="text-xs text-muted-foreground">Gestiona tus eventos</p>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-2">
        <Card className="border-border bg-card p-2.5">
          <div className="flex flex-col items-center text-center">
            <DollarSign className="mb-1 h-4 w-4 text-primary" />
            <p className="text-[10px] text-muted-foreground">Ventas</p>
            <p className="text-xs font-bold text-foreground">{formatCLP(totalRevenue)}</p>
          </div>
        </Card>
        <Card className="border-border bg-card p-2.5">
          <div className="flex flex-col items-center text-center">
            <Ticket className="mb-1 h-4 w-4 text-primary" />
            <p className="text-[10px] text-muted-foreground">Vendidos</p>
            <p className="text-xs font-bold text-foreground">
              {totalTickets}/{totalCapacity}
            </p>
          </div>
        </Card>
        <Card className="border-border bg-card p-2.5">
          <div className="flex flex-col items-center text-center">
            <TrendingUp className="mb-1 h-4 w-4 text-primary" />
            <p className="text-[10px] text-muted-foreground">Activos</p>
            <p className="text-xs font-bold text-foreground">{activeEvents}</p>
          </div>
        </Card>
      </div>

      {/* Events List */}
      <div className="space-y-2">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Mis Eventos</h3>
          <Button
            onClick={() => setView("create")}
            size="sm"
            className="bg-primary text-primary-foreground h-9 text-xs px-3"
          >
            <Plus className="mr-1 h-3.5 w-3.5" />
            <span>Nuevo</span>
          </Button>
        </div>

        {events.map((event) => (
          <Card
            key={event.id}
            className="border-border bg-card overflow-hidden cursor-pointer transition-all hover:border-muted-foreground/50"
            onClick={() => onSelectEvent?.(event.id)}
          >
            <div className="flex">
              <div className="h-20 w-16 shrink-0">
                <img src={event.image || "/placeholder.svg"} alt={event.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 p-2.5 min-w-0">
                <div className="flex items-start justify-between gap-1">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                      <h4 className="text-xs font-semibold text-foreground truncate max-w-[120px]">{event.name}</h4>
                      {getStatusBadge(event.status)}
                    </div>
                    <p className="text-[10px] text-muted-foreground truncate">{event.date}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{event.location}</p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-9 w-9 p-0 text-muted-foreground shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-card border-border">
                      <DropdownMenuItem className="text-foreground text-xs">
                        <Edit className="mr-2 h-3.5 w-3.5" />
                        <span>Editar</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive text-xs">
                        <Trash2 className="mr-2 h-3.5 w-3.5" />
                        <span>Eliminar</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground">
                    {event.ticketsSold.toLocaleString("es-CL")} vendidos
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
