"use client"

import type React from "react"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { getEmailValidationError } from "@/lib/email-validation"

interface LoginModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LoginModal({ open, onOpenChange }: LoginModalProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isAdminMode, setIsAdminMode] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleModeSwitch = (adminMode: boolean) => {
    setIsAdminMode(adminMode)
    setError(null)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    const emailError = getEmailValidationError(email)
    if (emailError) {
      setError(emailError)
      setIsLoading(false)
      return
    }

    try {
      console.log("[v0] Attempting login with email:", email)

      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      console.log("[v0] Login response:", { data, error: signInError })

      if (signInError) {
        // Check if it's an email confirmation issue
        if (signInError.message.includes("Email not confirmed")) {
          throw new Error(
            "Please confirm your email address before logging in. Check your inbox for the confirmation link.",
          )
        }
        // Check if it's invalid credentials
        if (signInError.message.includes("Invalid login credentials")) {
          throw new Error("Invalid email or password. Please check your credentials and try again.")
        }
        throw signInError
      }

      if (!data.user) {
        throw new Error("Login failed. Please try again.")
      }

      console.log("[v0] User logged in successfully:", data.user.id)

      // Check user role and redirect
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single()

      console.log("[v0] Profile data:", { profile, error: profileError })

      if (profileError) {
        console.error("[v0] Profile fetch error:", profileError)
        throw new Error("Unable to fetch user profile. Please try again.")
      }

      if (!profile) {
        throw new Error("User profile not found. Please contact support.")
      }

      const redirectPath = profile.role === "admin" ? "/admin" : "/student"
      console.log("[v0] Redirecting to:", redirectPath)

      onOpenChange(false)
      // Use window.location.href instead of router.push to ensure cookies are properly set
      window.location.href = redirectPath
    } catch (error: unknown) {
      console.error("[v0] Login error:", error)
      setError(error instanceof Error ? error.message : "An error occurred during login")
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-gray-100">Welcome Back to SLTC Uni Votes</DialogTitle>
          <DialogDescription className="text-gray-600 dark:text-gray-400">
            Login to participate in campus elections
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 rounded-lg bg-muted p-1">
          <Button
            type="button"
            variant={!isAdminMode ? "default" : "ghost"}
            className="flex-1"
            size="sm"
            onClick={() => handleModeSwitch(false)}
          >
            Student
          </Button>
          <Button
            type="button"
            variant={isAdminMode ? "default" : "ghost"}
            className="flex-1"
            size="sm"
            onClick={() => handleModeSwitch(true)}
          >
            Admin
          </Button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="login-email">Email</Label>
            <Input
              id="login-email"
              type="email"
              placeholder={isAdminMode ? "admin@sltc.ac.lk" : "student@sltc.ac.lk"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="login-password">Password</Label>
            <Input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Logging in..." : `Login as ${isAdminMode ? "Admin" : "Student"}`}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
