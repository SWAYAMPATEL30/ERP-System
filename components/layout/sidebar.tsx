"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/providers/auth-provider"
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  ClipboardList,
  FileText,
  Receipt,
  BarChart3,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react"

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["admin", "manager", "accountant", "operator"],
  },
  {
    name: "Purchase Orders",
    href: "/purchase-orders",
    icon: ShoppingCart,
    roles: ["admin", "manager", "accountant"],
  },
  {
    name: "Inventory",
    href: "/inventory",
    icon: Package,
    roles: ["admin", "manager", "operator"],
  },
  {
    name: "Job Cards",
    href: "/job-cards",
    icon: ClipboardList,
    roles: ["admin", "manager", "operator"],
  },
  {
    name: "Invoices",
    href: "/invoices",
    icon: FileText,
    roles: ["admin", "manager", "accountant"],
  },
  {
    name: "E-Way Bills",
    href: "/eway-bills",
    icon: Receipt,
    roles: ["admin", "manager", "accountant"],
  },
  {
    name: "Reports",
    href: "/reports",
    icon: BarChart3,
    roles: ["admin", "manager", "accountant"],
  },
  {
    name: "Customers",
    href: "/customers",
    icon: Users,
    roles: ["admin", "manager"],
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
    roles: ["admin"],
  },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()

  // Check if device is mobile and handle responsive behavior
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024
      setIsMobile(mobile)
      if (!mobile) {
        setIsOpen(false)
      }
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Close sidebar when route changes on mobile
  useEffect(() => {
    if (isMobile) {
      setIsOpen(false)
    }
  }, [pathname, isMobile])

  const filteredNavigation = navigation.filter((item) => user && item.roles.includes(user.role))

  const handleLogout = () => {
    logout()
    setIsOpen(false)
  }

  const toggleSidebar = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      {/* Mobile menu button - Fixed position */}
      {isMobile && (
        <div className="fixed top-4 left-4 z-50">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleSidebar}
            className="h-12 w-12 bg-white shadow-lg border-2"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out",
          "lg:translate-x-0 lg:static lg:inset-0 lg:w-64",
          isOpen || !isMobile ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-center h-16 lg:h-14 border-b border-gray-200 px-4">
            <Link
              href="/dashboard"
              className="text-xl lg:text-lg font-bold text-blue-600 hover:text-blue-700 transition-colors"
              onClick={() => isMobile && setIsOpen(false)}
            >
              PrintERP
            </Link>
          </div>

          {/* User info */}
          <div className="p-4 lg:p-3 border-b border-gray-200">
            <div className="text-base lg:text-sm font-medium text-gray-900 truncate">{user?.name}</div>
            <div className="text-sm lg:text-xs text-gray-500 capitalize">{user?.role}</div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 lg:p-2 space-y-2 lg:space-y-1 overflow-y-auto">
            {filteredNavigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center px-4 py-3 lg:px-3 lg:py-2 text-base lg:text-sm font-medium rounded-lg transition-all duration-200",
                    "hover:bg-gray-100 hover:text-gray-900 active:bg-gray-200 active:scale-95",
                    isActive
                      ? "bg-blue-100 text-blue-700 border-l-4 border-blue-600"
                      : "text-gray-600 hover:border-l-4 hover:border-gray-300",
                  )}
                  onClick={() => isMobile && setIsOpen(false)}
                >
                  <item.icon className="mr-4 lg:mr-3 h-6 w-6 lg:h-5 lg:w-5 flex-shrink-0" />
                  <span className="truncate">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 lg:p-2 border-t border-gray-200">
            <Button
              variant="ghost"
              className="w-full justify-start py-3 lg:py-2 text-base lg:text-sm hover:bg-red-50 hover:text-red-600 transition-colors"
              onClick={handleLogout}
            >
              <LogOut className="mr-4 lg:mr-3 h-6 w-6 lg:h-5 lg:w-5 flex-shrink-0" />
              <span className="truncate">Logout</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && isMobile && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-50 transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
