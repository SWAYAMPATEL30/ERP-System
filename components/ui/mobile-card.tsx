"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface MobileCardProps {
  title: string
  subtitle?: string
  amount?: string
  status?: string
  statusVariant?: "default" | "secondary" | "destructive" | "outline"
  actions?: React.ReactNode
  children?: React.ReactNode
}

export function MobileCard({
  title,
  subtitle,
  amount,
  status,
  statusVariant = "default",
  actions,
  children,
}: MobileCardProps) {
  return (
    <Card className="w-full">
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <div className="space-y-1 flex-1">
            <h3 className="font-medium text-gray-900 text-base">{title}</h3>
            {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
          </div>
          {amount && (
            <div className="text-right">
              <p className="font-semibold text-lg">{amount}</p>
            </div>
          )}
        </div>

        {status && (
          <div className="flex justify-between items-center">
            <Badge variant={statusVariant} className="text-xs">
              {status}
            </Badge>
          </div>
        )}

        {children}

        {actions && <div className="flex gap-2 pt-2 border-t">{actions}</div>}
      </CardContent>
    </Card>
  )
}
