"use client"

import type React from "react"
import { useAuth } from "@/components/providers/auth-provider"
import { Sidebar } from "./sidebar"
import { redirect } from "next/navigation"

export function MainLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 lg:h-32 lg:w-32 border-b-2 border-blue-600"></div>
          <p className="text-gray-600 text-sm lg:text-base">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        {/* Main content area with proper spacing for mobile menu button */}
        <main className="flex-1 p-4 pt-20 lg:pt-4 lg:p-6 xl:p-8 overflow-x-hidden">
          <div className="max-w-full mx-auto">{children}</div>
        </main>
      </div>
    </div>
  )
}
