"use client"

import { useState } from "react"
import Link from "next/link"
import { MainLayout } from "@/components/layout/main-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MobileCard } from "@/components/ui/mobile-card"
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
import { useToast } from "@/hooks/use-toast"
import { Plus, Search, Eye, Edit, Download, CheckCircle, Clock, AlertTriangle, ArrowLeft } from "lucide-react"

interface PurchaseOrder {
  id: string
  poNumber: string
  customer: string
  date: string
  dueDate: string
  items: Array<{
    description: string
    quantity: number
    rate: number
    amount: number
  }>
  subtotal: number
  cgst: number
  sgst: number
  igst: number
  total: number
  status: "draft" | "pending" | "approved" | "completed" | "cancelled"
}

const samplePOs: PurchaseOrder[] = [
  {
    id: "1",
    poNumber: "PO-2024-001",
    customer: "ABC Corporation",
    date: "2024-01-15",
    dueDate: "2024-01-25",
    items: [
      { description: "Business Cards - 1000 pcs", quantity: 1, rate: 2500, amount: 2500 },
      { description: "Letterheads - 500 pcs", quantity: 1, rate: 1500, amount: 1500 },
    ],
    subtotal: 4000,
    cgst: 360,
    sgst: 360,
    igst: 0,
    total: 4720,
    status: "approved",
  },
  {
    id: "2",
    poNumber: "PO-2024-002",
    customer: "XYZ Limited",
    date: "2024-01-14",
    dueDate: "2024-01-24",
    items: [{ description: "Brochures - 2000 pcs", quantity: 1, rate: 8000, amount: 8000 }],
    subtotal: 8000,
    cgst: 720,
    sgst: 720,
    igst: 0,
    total: 9440,
    status: "pending",
  },
  {
    id: "3",
    poNumber: "PO-2024-003",
    customer: "Tech Solutions",
    date: "2024-01-13",
    dueDate: "2024-01-23",
    items: [{ description: "Flyers - 5000 pcs", quantity: 1, rate: 3000, amount: 3000 }],
    subtotal: 3000,
    cgst: 270,
    sgst: 270,
    igst: 0,
    total: 3540,
    status: "completed",
  },
]

export default function PurchaseOrdersPage() {
  const [pos, setPOs] = useState<PurchaseOrder[]>(samplePOs)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const { toast } = useToast()

  const filteredPOs = pos.filter((po) => {
    const matchesSearch =
      po.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      po.customer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || po.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      case "approved":
        return <CheckCircle className="w-4 h-4" />
      case "pending":
        return <Clock className="w-4 h-4" />
      default:
        return <AlertTriangle className="w-4 h-4" />
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "completed":
        return "default" as const
      case "approved":
        return "secondary" as const
      case "pending":
        return "outline" as const
      default:
        return "destructive" as const
    }
  }

  const handleCreatePO = () => {
    toast({
      title: "Success",
      description: "Purchase order created successfully",
    })
    setIsCreateDialogOpen(false)
  }

  const handleDownloadPDF = (po: PurchaseOrder) => {
    toast({
      title: "Download Started",
      description: `PDF for ${po.poNumber} is being generated`,
    })
  }

  const handleCreateJobCard = (po: PurchaseOrder) => {
    toast({
      title: "Job Card Created",
      description: `Job card created for ${po.poNumber}`,
    })
  }

  const handleCreateInvoice = (po: PurchaseOrder) => {
    toast({
      title: "Invoice Created",
      description: `Invoice created for ${po.poNumber}`,
    })
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="outline" size="sm" className="touch-target bg-transparent">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Purchase Orders</h1>
              <p className="text-gray-600">Manage your purchase orders and track their status</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Link href="/customers" className="w-full sm:w-auto">
              <Button variant="outline" size="sm" className="w-full touch-target bg-transparent">
                Manage Customers
              </Button>
            </Link>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="w-full sm:w-auto touch-target">
                  <Plus className="w-4 h-4 mr-2" />
                  Create PO
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Purchase Order</DialogTitle>
                  <DialogDescription>Fill in the details to create a new purchase order</DialogDescription>
                </DialogHeader>
                <CreatePOForm onSubmit={handleCreatePO} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by PO number or customer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-full sm:w-48 h-12">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Purchase Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Purchase Orders</CardTitle>
            <CardDescription>{filteredPOs.length} purchase orders found</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>PO Number</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPOs.map((po) => (
                    <TableRow key={po.id}>
                      <TableCell className="font-medium">{po.poNumber}</TableCell>
                      <TableCell>{po.customer}</TableCell>
                      <TableCell>{po.date}</TableCell>
                      <TableCell>{po.dueDate}</TableCell>
                      <TableCell>₹{po.total.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(po.status)}>
                          {getStatusIcon(po.status)}
                          <span className="ml-1 capitalize">{po.status}</span>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => setSelectedPO(po)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDownloadPDF(po)}>
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
              {filteredPOs.map((po) => (
                <MobileCard
                  key={po.id}
                  title={po.poNumber}
                  subtitle={po.customer}
                  amount={`₹${po.total.toLocaleString()}`}
                  status={po.status}
                  statusVariant={getStatusVariant(po.status)}
                  actions={
                    <div className="flex gap-2 flex-wrap">
                      <Button variant="outline" size="sm" onClick={() => setSelectedPO(po)} className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDownloadPDF(po)} className="flex-1">
                        <Download className="w-4 h-4 mr-2" />
                        PDF
                      </Button>
                      {po.status === "approved" && (
                        <>
                          <Link href="/job-cards" className="flex-1">
                            <Button variant="outline" size="sm" className="w-full bg-transparent">
                              Job Card
                            </Button>
                          </Link>
                          <Link href="/invoices" className="flex-1">
                            <Button variant="outline" size="sm" className="w-full bg-transparent">
                              Invoice
                            </Button>
                          </Link>
                        </>
                      )}
                    </div>
                  }
                >
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Date:</span>
                      <span>{po.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Due Date:</span>
                      <span>{po.dueDate}</span>
                    </div>
                  </div>
                </MobileCard>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* PO Details Dialog */}
        <Dialog open={!!selectedPO} onOpenChange={() => setSelectedPO(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Purchase Order Details</DialogTitle>
              <DialogDescription>
                {selectedPO?.poNumber} - {selectedPO?.customer}
              </DialogDescription>
            </DialogHeader>
            {selectedPO && <PODetailsView po={selectedPO} />}
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  )
}

function CreatePOForm({ onSubmit }: { onSubmit: () => void }) {
  const [items, setItems] = useState([{ description: "", quantity: 1, rate: 0 }])

  const addItem = () => {
    setItems([...items, { description: "", quantity: 1, rate: 0 }])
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

        {items.map((item, index) => (
          <div key={index} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
            <div className="sm:col-span-5">
              <Label>Description</Label>
              <Input
                value={item.description}
                onChange={(e) => updateItem(index, "description", e.target.value)}
                placeholder="Item description"
              />
            </div>
            <div className="sm:col-span-2">
              <Label>Quantity</Label>
              <Input
                type="number"
                value={item.quantity}
                onChange={(e) => updateItem(index, "quantity", Number.parseInt(e.target.value) || 0)}
              />
            </div>
            <div className="sm:col-span-2">
              <Label>Rate</Label>
              <Input
                type="number"
                value={item.rate}
                onChange={(e) => updateItem(index, "rate", Number.parseFloat(e.target.value) || 0)}
              />
            </div>
            <div className="sm:col-span-2">
              <Label>Amount</Label>
              <Input value={`₹${(item.quantity * item.rate).toLocaleString()}`} disabled />
            </div>
            <div className="sm:col-span-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => removeItem(index)}
                disabled={items.length === 1}
                className="w-full"
              >
                ×
              </Button>
            </div>
          </div>
        ))}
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

      <div className="flex flex-col sm:flex-row justify-end gap-2">
        <Button type="button" variant="outline" className="w-full sm:w-auto bg-transparent">
          Save as Draft
        </Button>
        <Button type="button" onClick={onSubmit} className="w-full sm:w-auto">
          Create PO
        </Button>
      </div>
    </div>
  )
}

function PODetailsView({ po }: { po: PurchaseOrder }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <h3 className="font-medium text-gray-900">Customer Information</h3>
          <p className="text-gray-600">{po.customer}</p>
        </div>
        <div>
          <h3 className="font-medium text-gray-900">Order Details</h3>
          <p className="text-gray-600">Date: {po.date}</p>
          <p className="text-gray-600">Due Date: {po.dueDate}</p>
        </div>
      </div>

      <div>
        <h3 className="font-medium text-gray-900 mb-4">Items</h3>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {po.items.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.description}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>₹{item.rate.toLocaleString()}</TableCell>
                  <TableCell>₹{item.amount.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="space-y-2 max-w-sm ml-auto">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>₹{po.subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>CGST:</span>
            <span>₹{po.cgst.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>SGST:</span>
            <span>₹{po.sgst.toLocaleString()}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>Total:</span>
            <span>₹{po.total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
        <Link href="/job-cards" className="flex-1">
          <Button className="w-full">Create Job Card</Button>
        </Link>
        <Link href="/invoices" className="flex-1">
          <Button variant="outline" className="w-full bg-transparent">
            Create Invoice
          </Button>
        </Link>
      </div>
    </div>
  )
}
