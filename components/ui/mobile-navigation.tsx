"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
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
  Menu,
} from "lucide-react"

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["admin", "manager", "accountant", "operator"],
  },
  { name: "Purchase Orders", href: "/purchase-orders", icon: ShoppingCart, roles: ["admin", "manager", "accountant"] },
  { name: "Inventory", href: "/inventory", icon: Package, roles: ["admin", "manager", "operator"] },
  { name: "Job Cards", href: "/job-cards", icon: ClipboardList, roles: ["admin", "manager", "operator"] },
  { name: "Invoices", href: "/invoices", icon: FileText, roles: ["admin", "manager", "accountant"] },
  { name: "E-Way Bills", href: "/eway-bills", icon: Receipt, roles: ["admin", "manager", "accountant"] },
  { name: "Reports", href: "/reports", icon: BarChart3, roles: ["admin", "manager", "accountant"] },
  { name: "Customers", href: "/customers", icon: Users, roles: ["admin", "manager"] },
  { name: "Settings", href: "/settings", icon: Settings, roles: ["admin"] },
]

export function MobileNavigation() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { user } = useAuth()

  const filteredNavigation = navigation.filter((item) => user && item.roles.includes(user.role))

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="fixed top-4 left-4 z-50 bg-transparent">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center justify-center h-16 border-b border-gray-200">
              <h1 className="text-xl font-bold text-blue-600">PrintERP</h1>
            </div>

            {/* User info */}
            <div className="p-4 border-b border-gray-200">
              <div className="text-sm font-medium text-gray-900">{user?.name}</div>
              <div className="text-xs text-gray-500 capitalize">{user?.role}</div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
              {filteredNavigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center px-3 py-3 text-sm font-medium rounded-md transition-colors",
                      isActive ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
                    )}
                    onClick={() => setOpen(false)}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
