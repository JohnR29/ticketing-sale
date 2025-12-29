"use client"

import type React from "react"
import { useState } from "react"
import { Lock, Mail, Eye, EyeOff, CreditCard } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { UserRole } from "@/lib/types"

interface AuthViewProps {
  onLogin: (role: UserRole) => void
}

export function AuthView({ onLogin }: AuthViewProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isProducer, setIsProducer] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      onLogin(isProducer ? "producer" : "fan")
    }, 1200)
  }

  const handleSocialLogin = (provider: string) => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      onLogin("fan")
    }, 1000)
  }

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-4 py-8 max-w-full overflow-x-hidden">
      {/* Logo */}
      <div className="mb-6 text-center">
        <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
          <span className="text-2xl font-bold text-primary">CT</span>
        </div>
        <h1 className="text-xl font-bold text-foreground">CORE TICKETS</h1>
        <p className="text-xs text-muted-foreground mt-1">Tu entrada al underground</p>
      </div>

      {/* Login Card */}
      <Card className="w-full max-w-sm border-border bg-card p-4">
        {/* Portal Toggle */}
        <Tabs defaultValue="fan" className="mb-4" onValueChange={(v) => setIsProducer(v === "producer")}>
          <TabsList className="grid w-full grid-cols-2 bg-muted h-10">
            <TabsTrigger
              value="fan"
              className="text-xs data-[state=active]:bg-card data-[state=active]:text-foreground"
            >
              <span>Fan</span>
            </TabsTrigger>
            <TabsTrigger
              value="producer"
              className="text-xs data-[state=active]:bg-card data-[state=active]:text-foreground"
            >
              <span>Productor</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-xs text-foreground">
              Correo
            </Label>
            <div className="relative">
              <Input
                id="email"
                type="email"
                placeholder="tu@correo.cl"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 border-border bg-muted pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary"
                required
              />
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-xs text-foreground">
              Contraseña
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 border-border bg-muted pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary"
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
              className="text-[10px] text-muted-foreground hover:text-primary transition-colors min-h-[44px] px-1"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          {/* Login Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 bg-primary text-xs font-semibold text-primary-foreground shadow-[0_0_20px_rgba(0,255,65,0.3)] hover:shadow-[0_0_30px_rgba(0,255,65,0.5)]"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                <span>Ingresando...</span>
              </span>
            ) : (
              <span>{isProducer ? "Ingresar como Productor" : "Iniciar Sesión"}</span>
            )}
          </Button>

          {/* Producer Stripe Connect */}
          {isProducer && (
            <>
              <div className="relative my-3">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-card px-3 text-[10px] text-muted-foreground">o</span>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                className="w-full h-11 border-border bg-transparent text-xs font-medium text-foreground hover:bg-muted"
              >
                <CreditCard className="mr-2 h-4 w-4 text-primary shrink-0" />
                <span>Conectar con Stripe</span>
              </Button>
            </>
          )}

          {/* Fan Social Login */}
          {!isProducer && (
            <>
              <div className="relative my-3">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-card px-3 text-[10px] text-muted-foreground">o continúa con</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialLogin("google")}
                  className="h-11 border-border bg-transparent text-xs text-foreground hover:bg-muted"
                >
                  <svg className="mr-1.5 h-4 w-4 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span>Google</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialLogin("spotify")}
                  className="h-11 border-border bg-transparent text-xs text-foreground hover:bg-muted"
                >
                  <svg className="mr-1.5 h-4 w-4 shrink-0 text-[#1DB954]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                  </svg>
                  <span>Spotify</span>
                </Button>
              </div>
            </>
          )}
        </form>
      </Card>

      <p className="mt-4 text-center text-[10px] text-muted-foreground max-w-xs px-4">
        Al ingresar, aceptas nuestros términos y política de privacidad.
      </p>
    </div>
  )
}
