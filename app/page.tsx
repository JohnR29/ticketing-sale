"use client"

import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import { BottomNav } from "@/components/bottom-nav"
import { AuthView } from "@/components/auth-view"
import { EventsList } from "@/components/events-list"
import { EventLanding } from "@/components/event-landing"
import { TicketSelection } from "@/components/ticket-selection"
import { CheckoutFlow } from "@/components/checkout-flow"
import { DigitalTicket } from "@/components/digital-ticket"
import { UserProfile } from "@/components/user-profile"
import { TicketWallet } from "@/components/fan/ticket-wallet"
import { ProducerSummary } from "@/components/producer/producer-summary"
import { ProducerEvents } from "@/components/producer/producer-events"
import { ProducerDashboard } from "@/components/producer-dashboard"
import { AdminDashboard } from "@/components/admin/admin-dashboard"
import { AdminApprovals } from "@/components/admin/admin-approvals"
import { AdminScanner } from "@/components/admin-scanner"
import { mockEvents, type Event, type TicketTier } from "@/lib/mock-data"
import type { UserRole, ViewType } from "@/lib/types"

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentRole, setCurrentRole] = useState<UserRole>("fan")
  const [currentView, setCurrentView] = useState<ViewType>("login")
  const [ticketUsed, setTicketUsed] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<Event>(mockEvents[0])
  const [selectedTicket, setSelectedTicket] = useState<TicketTier>(mockEvents[0].tickets[1])

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role)
    const defaultViews: Record<UserRole, ViewType> = {
      fan: "events",
      producer: "producer-dashboard",
      admin: "admin-dashboard",
    }
    setCurrentView(defaultViews[role])
  }

  const handleLogin = (role: UserRole) => {
    setIsLoggedIn(true)
    setCurrentRole(role)
    const defaultViews: Record<UserRole, ViewType> = {
      fan: "events",
      producer: "producer-dashboard",
      admin: "admin-dashboard",
    }
    setCurrentView(defaultViews[role])
  }

  const handleSelectEvent = (event: Event) => {
    setSelectedEvent(event)
    setCurrentView("event")
  }

  const handleSelectTicket = (ticket: TicketTier) => {
    setSelectedTicket(ticket)
    setCurrentView("checkout")
  }

  const handleViewTicket = (event: Event, ticket: TicketTier) => {
    setSelectedEvent(event)
    setSelectedTicket(ticket)
    setCurrentView("myticket")
  }

  // Determine if bottom nav should show
  const showBottomNav =
    isLoggedIn && !["event", "tickets", "checkout", "myticket", "producer-create"].includes(currentView)

  return (
    <main className="min-h-dvh w-screen bg-background max-w-full overflow-x-hidden">
      <AppHeader currentRole={currentRole} onRoleChange={handleRoleChange} isLoggedIn={isLoggedIn} />

      <div style={{ paddingBottom: showBottomNav ? "5rem" : "0" }}>
        {/* Auth View */}
        {currentView === "login" && <AuthView onLogin={handleLogin} />}

        {/* Fan Views */}
        {currentView === "events" && <EventsList onSelectEvent={handleSelectEvent} />}
        {currentView === "event" && (
          <EventLanding
            event={selectedEvent}
            onBuyTickets={() => setCurrentView("tickets")}
            onBack={() => setCurrentView("events")}
          />
        )}
        {currentView === "tickets" && (
          <TicketSelection
            event={selectedEvent}
            onCheckout={handleSelectTicket}
            onBack={() => setCurrentView("event")}
          />
        )}
        {currentView === "checkout" && (
          <CheckoutFlow
            event={selectedEvent}
            ticket={selectedTicket}
            onComplete={() => setCurrentView("wallet")}
            onBack={() => setCurrentView("tickets")}
          />
        )}
        {currentView === "wallet" && <TicketWallet onViewTicket={handleViewTicket} />}
        {currentView === "myticket" && (
          <DigitalTicket
            event={selectedEvent}
            ticket={selectedTicket}
            isUsed={ticketUsed}
            onToggleUsed={() => setTicketUsed(!ticketUsed)}
            onBack={() => setCurrentView("wallet")}
          />
        )}
        {currentView === "profile" && <UserProfile onViewTickets={() => setCurrentView("wallet")} />}

        {/* Producer Views */}
        {currentView === "producer-dashboard" && <ProducerSummary />}
        {currentView === "producer-events" && (
          <ProducerEvents onCreateEvent={() => setCurrentView("producer-create")} onSelectEvent={handleSelectEvent} />
        )}
        {currentView === "producer-create" && (
          <ProducerDashboard
            onSelectEvent={(eventId) => {
              const event = mockEvents.find((e) => e.id === eventId)
              if (event) {
                setSelectedEvent(event)
                setCurrentView("event")
              }
            }}
            onBack={() => setCurrentView("producer-events")}
          />
        )}
        {currentView === "scanner" && <AdminScanner />}

        {/* Admin Views */}
        {currentView === "admin-dashboard" && <AdminDashboard />}
        {currentView === "admin-approvals" && <AdminApprovals />}
      </div>

      {showBottomNav && <BottomNav currentView={currentView} currentRole={currentRole} onViewChange={setCurrentView} />}
    </main>
  )
}
