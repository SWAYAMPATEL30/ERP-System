"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Download, FileText, BarChart3, TrendingUp, TrendingDown, DollarSign } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const salesData = [
  { month: "Jan", sales: 45000, purchases: 25000, profit: 20000 },
  { month: "Feb", sales: 52000, purchases: 28000, profit: 24000 },
  { month: "Mar", sales: 48000, purchases: 26000, profit: 22000 },
  { month: "Apr", sales: 61000, purchases: 32000, profit: 29000 },
  { month: "May", sales: 55000, purchases: 30000, profit: 25000 },
  { month: "Jun", sales: 67000, purchases: 35000, profit: 32000 },
]

const gstData = [
  { month: "Jan", cgst: 4050, sgst: 4050, igst: 1800, total: 9900 },
  { month: "Feb", cgst: 4680, sgst: 4680, igst: 2160, total: 11520 },
  { month: "Mar", cgst: 4320, sgst: 4320, igst: 1980, total: 10620 },
  { month: "Apr", cgst: 5490, sgst: 5490, igst: 2520, total: 13500 },
  { month: "May", cgst: 4950, sgst: 4950, igst: 2280, total: 12180 },
  { month: "Jun", cgst: 6030, sgst: 6030, igst: 2760, total: 14820 },
]

const customerData = [
  { name: "ABC Corporation", value: 35, color: "#3B82F6" },
  { name: "XYZ Limited", value: 25, color: "#10B981" },
  { name: "Tech Solutions", value: 20, color: "#F59E0B" },
  { name: "Print Media", value: 15, color: "#EF4444" },
  { name: "Others", value: 5, color: "#8B5CF6" },
]

const recentTransactions = [
  { id: "1", type: "Sale", customer: "ABC Corporation", amount: 4720, date: "2024-01-20", status: "Paid" },
  { id: "2", type: "Purchase", supplier: "Paper Supplies Co.", amount: 12500, date: "2024-01-19", status: "Paid" },
  { id: "3", type: "Sale", customer: "XYZ Limited", amount: 9440, date: "2024-01-18", status: "Pending" },
  { id: "4", type: "Purchase", supplier: "Ink Solutions Ltd.", amount: 6000, date: "2024-01-17", status: "Paid" },
]

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState("sales")
  const [dateRange, setDateRange] = useState("last-6-months")
  const { toast } = useToast()

  const handleExportReport = (format: string) => {
    toast({
      title: "Export Started",
      description: `Report is being exported as ${format.toUpperCase()}`,
    })
  }

  const totalSales = salesData.reduce((sum, item) => sum + item.sales, 0)
  const totalPurchases = salesData.reduce((sum, item) => sum + item.purchases, 0)
  const totalProfit = salesData.reduce((sum, item) => sum + item.profit, 0)
  const totalGST = gstData.reduce((sum, item) => sum + item.total, 0)

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600">Comprehensive business reports and financial analytics</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => handleExportReport("excel")}>
              <Download className="w-4 h-4 mr-2" />
              Export Excel
            </Button>
            <Button variant="outline" onClick={() => handleExportReport("pdf")}>
              <Download className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Report Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="reportType">Report Type</Label>
                <Select value={selectedReport} onValueChange={setSelectedReport}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Sales Report</SelectItem>
                    <SelectItem value="purchase">Purchase Report</SelectItem>
                    <SelectItem value="gst">GST Summary</SelectItem>
                    <SelectItem value="profit-loss">Profit & Loss</SelectItem>
                    <SelectItem value="customer">Customer Analysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateRange">Date Range</Label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select date range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                    <SelectItem value="last-3-months">Last 3 Months</SelectItem>
                    <SelectItem value="last-6-months">Last 6 Months</SelectItem>
                    <SelectItem value="last-year">Last Year</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="customDate">Custom Date (if selected)</Label>
                <div className="flex gap-2">
                  <Input type="date" placeholder="From" />
                  <Input type="date" placeholder="To" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalSales.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12%</span> from last period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Purchases</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalPurchases.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-red-600">+8%</span> from last period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
              <DollarSign className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalProfit.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+18%</span> from last period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total GST</CardTitle>
              <FileText className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalGST.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-blue-600">Tax collected</span>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales vs Purchases Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Sales vs Purchases Trend</CardTitle>
              <CardDescription>Monthly comparison of sales and purchases</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip
                    formatter={(value, name) => [
                      `₹${value.toLocaleString()}`,
                      name === "sales" ? "Sales" : name === "purchases" ? "Purchases" : "Profit",
                    ]}
                  />
                  <Bar dataKey="sales" fill="#3B82F6" name="sales" />
                  <Bar dataKey="purchases" fill="#EF4444" name="purchases" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Customer Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Customer Revenue Distribution</CardTitle>
              <CardDescription>Revenue percentage by top customers</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={customerData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {customerData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, "Revenue Share"]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {customerData.map((item, index) => (
                  <div key={index} className="flex items-center text-sm">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profit & Loss Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Profit & Loss Trend</CardTitle>
            <CardDescription>Monthly profit analysis over the selected period</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, "Profit"]} />
                <Line type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* GST Summary Chart */}
        <Card>
          <CardHeader>
            <CardTitle>GST Summary</CardTitle>
            <CardDescription>Monthly GST collection breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={gstData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => [
                    `₹${value.toLocaleString()}`,
                    name === "cgst" ? "CGST" : name === "sgst" ? "SGST" : name === "igst" ? "IGST" : "Total",
                  ]}
                />
                <Bar dataKey="cgst" stackId="a" fill="#3B82F6" />
                <Bar dataKey="sgst" stackId="a" fill="#10B981" />
                <Bar dataKey="igst" stackId="a" fill="#F59E0B" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest sales and purchase transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Party</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            transaction.type === "Sale" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </TableCell>
                      <TableCell>{transaction.type === "Sale" ? transaction.customer : transaction.supplier}</TableCell>
                      <TableCell>₹{transaction.amount.toLocaleString()}</TableCell>
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            transaction.status === "Paid"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {transaction.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Report Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Generate Detailed Reports</CardTitle>
            <CardDescription>Download comprehensive reports for accounting and compliance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button
                variant="outline"
                className="h-20 flex-col bg-transparent"
                onClick={() => handleExportReport("sales-excel")}
              >
                <BarChart3 className="w-6 h-6 mb-2" />
                Sales Report
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col bg-transparent"
                onClick={() => handleExportReport("purchase-excel")}
              >
                <TrendingDown className="w-6 h-6 mb-2" />
                Purchase Report
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col bg-transparent"
                onClick={() => handleExportReport("gst-excel")}
              >
                <FileText className="w-6 h-6 mb-2" />
                GST Summary
              </Button>
              <Button
                variant="outline"
                className="h-20 flex-col bg-transparent"
                onClick={() => handleExportReport("ledger-excel")}
              >
                <DollarSign className="w-6 h-6 mb-2" />
                Ledger Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
