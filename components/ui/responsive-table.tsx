"use client"

import type React from "react"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MobileCard } from "./mobile-card"

interface ResponsiveTableProps {
  headers: string[]
  data: any[]
  renderRow: (item: any, index: number) => React.ReactNode
  renderMobileCard?: (item: any, index: number) => React.ReactNode
  className?: string
}

export function ResponsiveTable({ headers, data, renderRow, renderMobileCard, className }: ResponsiveTableProps) {
  return (
    <>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <Table className={className}>
          <TableHeader>
            <TableRow>
              {headers.map((header, index) => (
                <TableHead key={index}>{header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>{data.map((item, index) => renderRow(item, index))}</TableBody>
        </Table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-3">
        {data.map((item, index) => (
          <div key={index}>
            {renderMobileCard ? (
              renderMobileCard(item, index)
            ) : (
              <MobileCard
                title={Object.values(item)[0] as string}
                subtitle={Object.values(item)[1] as string}
                amount={Object.values(item)[2] as string}
              />
            )}
          </div>
        ))}
      </div>
    </>
  )
}
