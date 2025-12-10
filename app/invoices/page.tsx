"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Plus, Search, Eye, Edit, Download, Send, CheckCircle, Clock, AlertTriangle, FileText } from "lucide-react"

interface Invoice {
  id: string
  invoiceNumber: string
  poNumber: string
  jobNumber?: string
  customer: {
    name: string
    address: string
    gstin: string
    email: string
    phone: string
  }
  date: string
  dueDate: string
  items: Array<{
    description: string
    hsn: string
    quantity: number
    rate: number
    amount: number
  }>
  subtotal: number
  cgst: number
  sgst: number
  igst: number
  total: number
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled"
  paymentTerms: string
  notes?: string
}

const sampleInvoices: Invoice[] = [
  {
    id: "1",
    invoiceNumber: "INV-2024-001",
    poNumber: "PO-2024-001",
    jobNumber: "JOB-2024-001",
    customer: {
      name: "ABC Corporation",
      address: "123 Business Street, Mumbai, Maharashtra 400001",
      gstin: "27ABCDE1234F1Z5",
      email: "accounts@abccorp.com",
      phone: "+91 98765 43210",
    },
    date: "2024-01-20",
    dueDate: "2024-02-19",
    items: [
      { description: "Business Cards - Premium", hsn: "4911", quantity: 1000, rate: 2.5, amount: 2500 },
      { description: "Letterheads - A4", hsn: "4911", quantity: 500, rate: 3.0, amount: 1500 },
    ],
    subtotal: 4000,
    cgst: 360,
    sgst: 360,
    igst: 0,
    total: 4720,
    status: "sent",
    paymentTerms: "Net 30 days",
    notes: "Thank you for your business!",
  },
  {
    id: "2",
    invoiceNumber: "INV-2024-002",
    poNumber: "PO-2024-002",
    jobNumber: "JOB-2024-002",
    customer: {
      name: "XYZ Limited",
      address: "456 Corporate Avenue, Delhi, Delhi 110001",
      gstin: "07XYZAB5678C1D2",
      email: "billing@xyzltd.com",
      phone: "+91 87654 32109",
    },
    date: "2024-01-22",
    dueDate: "2024-02-21",
    items: [{ description: "Marketing Brochures - Full Color", hsn: "4911", quantity: 2000, rate: 4.0, amount: 8000 }],
    subtotal: 8000,
    cgst: 720,
    sgst: 720,
    igst: 0,
    total: 9440,
    status: "draft",
    paymentTerms: "Net 30 days",
  },
]

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(sampleInvoices)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const { toast } = useToast()

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.poNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || invoice.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
        return <CheckCircle className="w-4 h-4" />
      case "sent":
        return <Send className="w-4 h-4" />
      case "overdue":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "paid":
        return "default"
      case "sent":
        return "secondary"
      case "overdue":
        return "destructive"
      case "cancelled":
        return "outline"
      default:
        return "outline"
    }
  }

  const handleCreateInvoice = () => {
    toast({
      title: "Success",
      description: "Invoice created successfully",
    })
    setIsCreateDialogOpen(false)
  }

  const handleDownloadPDF = (invoice: Invoice) => {
    toast({
      title: "Download Started",
      description: `PDF for ${invoice.invoiceNumber} is being generated`,
    })
  }

  const handleSendInvoice = (invoiceId: string) => {
    setInvoices((prev) => prev.map((inv) => (inv.id === invoiceId ? { ...inv, status: "sent" as const } : inv)))
    toast({
      title: "Invoice Sent",
      description: "Invoice has been sent to customer",
    })
  }

  const totalInvoices = invoices.length
  const paidInvoices = invoices.filter((inv) => inv.status === "paid").length
  const overdueInvoices = invoices.filter((inv) => inv.status === "overdue").length
  const totalRevenue = invoices.filter((inv) => inv.status === "paid").reduce((sum, inv) => sum + inv.total, 0)

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Invoices</h1>
            <p className="text-gray-600">Manage your invoices and track payments</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto">
                <Plus className="w-4 h-4 mr-2" />
                Create Invoice
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Invoice</DialogTitle>
                <DialogDescription>Generate a GST-compliant invoice</DialogDescription>
              </DialogHeader>
              <CreateInvoiceForm onSubmit={handleCreateInvoice} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalInvoices}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Paid Invoices</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{paidInvoices}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overdue</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{overdueInvoices}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <FileText className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalRevenue.toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by invoice number, customer, or PO..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Invoices Table */}
        <Card>
          <CardHeader>
            <CardTitle>Invoices</CardTitle>
            <CardDescription>{filteredInvoices.length} invoices found</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                      <TableCell>{invoice.customer.name}</TableCell>
                      <TableCell>{invoice.date}</TableCell>
                      <TableCell>{invoice.dueDate}</TableCell>
                      <TableCell>₹{invoice.total.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(invoice.status)}>
                          {getStatusIcon(invoice.status)}
                          <span className="ml-1 capitalize">{invoice.status}</span>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => setSelectedInvoice(invoice)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDownloadPDF(invoice)}>
                            <Download className="w-4 h-4" />
                          </Button>
                          {invoice.status === "draft" && (
                            <Button variant="outline" size="sm" onClick={() => handleSendInvoice(invoice.id)}>
                              <Send className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Invoice Details Dialog */}
        <Dialog open={!!selectedInvoice} onOpenChange={() => setSelectedInvoice(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Invoice Details</DialogTitle>
              <DialogDescription>
                {selectedInvoice?.invoiceNumber} - {selectedInvoice?.customer.name}
              </DialogDescription>
            </DialogHeader>
            {selectedInvoice && <InvoiceDetailsView invoice={selectedInvoice} />}
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  )
}

function CreateInvoiceForm({ onSubmit }: { onSubmit: () => void }) {
  const [items, setItems] = useState([{ description: "", hsn: "", quantity: 1, rate: 0 }])

  const addItem = () => {
    setItems([...items, { description: "", hsn: "", quantity: 1, rate: 0 }])
  }

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index))
  }

  const updateItem = (index: number, field: string, value: any) => {
    const updatedItems = [...items]
    updatedItems[index] = { ...updatedItems[index], [field]: value }
    setItems(updatedItems)
  }

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.rate, 0)
  const cgst = subtotal * 0.09
  const sgst = subtotal * 0.09
  const total = subtotal + cgst + sgst

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="customer">Customer</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select customer" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="abc-corp">ABC Corporation</SelectItem>
              <SelectItem value="xyz-ltd">XYZ Limited</SelectItem>
              <SelectItem value="tech-solutions">Tech Solutions</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="poNumber">PO Number (Optional)</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select PO" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PO-2024-001">PO-2024-001</SelectItem>
              <SelectItem value="PO-2024-002">PO-2024-002</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="invoiceDate">Invoice Date</Label>
          <Input type="date" defaultValue={new Date().toISOString().split("T")[0]} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="dueDate">Due Date</Label>
          <Input type="date" />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium">Items</h3>
          <Button type="button" variant="outline" onClick={addItem}>
            <Plus className="w-4 h-4 mr-2" />
            Add Item
          </Button>
        </div>

        <div className="overflow-x-auto">
          {items.map((item, index) => (
            <div key={index} className="grid grid-cols-12 gap-2 items-end mb-4">
              <div className="col-span-4">
                <Label>Description</Label>
                <Input
                  value={item.description}
                  onChange={(e) => updateItem(index, "description", e.target.value)}
                  placeholder="Item description"
                />
              </div>
              <div className="col-span-2">
                <Label>HSN Code</Label>
                <Input value={item.hsn} onChange={(e) => updateItem(index, "hsn", e.target.value)} placeholder="HSN" />
              </div>
              <div className="col-span-2">
                <Label>Quantity</Label>
                <Input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateItem(index, "quantity", Number.parseInt(e.target.value) || 0)}
                />
              </div>
              <div className="col-span-2">
                <Label>Rate</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={item.rate}
                  onChange={(e) => updateItem(index, "rate", Number.parseFloat(e.target.value) || 0)}
                />
              </div>
              <div className="col-span-1">
                <Label>Amount</Label>
                <Input value={`₹${(item.quantity * item.rate).toLocaleString()}`} disabled />
              </div>
              <div className="col-span-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => removeItem(index)}
                  disabled={items.length === 1}
                >
                  ×
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="paymentTerms">Payment Terms</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select payment terms" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="net-15">Net 15 days</SelectItem>
            <SelectItem value="net-30">Net 30 days</SelectItem>
            <SelectItem value="net-45">Net 45 days</SelectItem>
            <SelectItem value="due-on-receipt">Due on receipt</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes (Optional)</Label>
        <Textarea placeholder="Additional notes or terms..." rows={3} />
      </div>

      <div className="border-t pt-4">
        <div className="space-y-2 max-w-sm ml-auto">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>₹{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>CGST (9%):</span>
            <span>₹{cgst.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>SGST (9%):</span>
            <span>₹{sgst.toLocaleString()}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>Total:</span>
            <span>₹{total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline">
          Save as Draft
        </Button>
        <Button type="button" onClick={onSubmit}>
          Create Invoice
        </Button>
      </div>
    </div>
  )
}

function InvoiceDetailsView({ invoice }: { invoice: Invoice }) {
  return (
    <div className="space-y-6">
      {/* Invoice Header */}
      <div className="border-b pb-4">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold">INVOICE</h2>
            <p className="text-lg">{invoice.invoiceNumber}</p>
          </div>
          <div className="text-right">
            <p className="font-medium">PrintERP Solutions</p>
            <p className="text-sm text-gray-600">123 Print Street</p>
            <p className="text-sm text-gray-600">Mumbai, Maharashtra 400001</p>
            <p className="text-sm text-gray-600">GSTIN: 27PRINT1234E1Z5</p>
          </div>
        </div>
      </div>

      {/* Customer & Invoice Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-medium text-gray-900 mb-2">Bill To:</h3>
          <div className="text-sm">
            <p className="font-medium">{invoice.customer.name}</p>
            <p className="text-gray-600">{invoice.customer.address}</p>
            <p className="text-gray-600">GSTIN: {invoice.customer.gstin}</p>
            <p className="text-gray-600">{invoice.customer.email}</p>
            <p className="text-gray-600">{invoice.customer.phone}</p>
          </div>
        </div>
        <div>
          <h3 className="font-medium text-gray-900 mb-2">Invoice Details:</h3>
          <div className="text-sm space-y-1">
            <p>
              <span className="text-gray-600">Invoice Date:</span> {invoice.date}
            </p>
            <p>
              <span className="text-gray-600">Due Date:</span> {invoice.dueDate}
            </p>
            <p>
              <span className="text-gray-600">PO Number:</span> {invoice.poNumber}
            </p>
            {invoice.jobNumber && (
              <p>
                <span className="text-gray-600">Job Number:</span> {invoice.jobNumber}
              </p>
            )}
            <p>
              <span className="text-gray-600">Payment Terms:</span> {invoice.paymentTerms}
            </p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div>
        <h3 className="font-medium text-gray-900 mb-4">Items</h3>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>HSN Code</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoice.items.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.description}</TableCell>
                  <TableCell>{item.hsn}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>₹{item.rate.toLocaleString()}</TableCell>
                  <TableCell>₹{item.amount.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Totals */}
      <div className="border-t pt-4">
        <div className="space-y-2 max-w-sm ml-auto">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>₹{invoice.subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>CGST (9%):</span>
            <span>₹{invoice.cgst.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>SGST (9%):</span>
            <span>₹{invoice.sgst.toLocaleString()}</span>
          </div>
          {invoice.igst > 0 && (
            <div className="flex justify-between">
              <span>IGST (18%):</span>
              <span>₹{invoice.igst.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>Total:</span>
            <span>₹{invoice.total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoice.notes && (
        <div className="border-t pt-4">
          <h3 className="font-medium text-gray-900 mb-2">Notes:</h3>
          <p className="text-sm text-gray-600">{invoice.notes}</p>
        </div>
      )}
    </div>
  )
}
