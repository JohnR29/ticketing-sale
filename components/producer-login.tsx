"use client"

import type React from "react"
import { useState } from "react"
import { Lock, Mail, CreditCard, Eye, EyeOff } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ProducerLoginProps {
  onLogin: () => void
}

export function ProducerLogin({ onLogin }: ProducerLoginProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Mock login delay
    setTimeout(() => {
      setIsLoading(false)
      onLogin()
    }, 1500)
  }

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-4 py-8 max-w-full overflow-x-hidden">
      {/* Logo / Brand */}
      <div className="mb-8 text-center">
        <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
          <span className="text-2xl font-bold text-primary">CU</span>
        </div>
        <h1 className="text-xl font-bold text-foreground">CORE UNDERGROUND</h1>
        <p className="text-sm text-muted-foreground">Portal de Productores</p>
      </div>

      {/* Login Card */}
      <Card className="w-full max-w-sm border-border bg-card p-5">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Field */}
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-sm text-foreground">
              Correo Electrónico
            </Label>
            <div className="relative">
              <Input
                id="email"
                type="email"
                placeholder="tu@productora.cl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 border-border bg-muted pl-10 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
                required
              />
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-sm text-foreground">
              Contraseña
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 border-border bg-muted pl-10 pr-10 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary"
                required
              />
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground min-h-[44px] min-w-[44px] flex items-center justify-center -mr-2"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button
              type="button"
              className="text-xs text-muted-foreground hover:text-primary transition-colors min-h-[44px] px-2"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          {/* Login Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 bg-primary text-sm font-semibold text-primary-foreground shadow-[0_0_20px_rgba(0,255,65,0.3)] transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(0,255,65,0.5)]"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                <span>Ingresando...</span>
              </span>
            ) : (
              <span>Ingresar como Productor</span>
            )}
          </Button>

          {/* Divider */}
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-card px-3 text-xs text-muted-foreground">o</span>
            </div>
          </div>

          {/* Stripe Connect Button */}
          <Button
            type="button"
            variant="outline"
            className="w-full h-12 border-border bg-transparent text-sm font-medium text-foreground hover:bg-muted"
          >
            <CreditCard className="mr-2 h-4 w-4 text-primary" />
            <span>Conectar con Stripe</span>
          </Button>
        </form>
      </Card>

      {/* Footer Text */}
      <p className="mt-6 text-center text-xs text-muted-foreground max-w-xs">
        Al ingresar, aceptas nuestros términos de servicio y política de privacidad.
      </p>
    </div>
  )
}
