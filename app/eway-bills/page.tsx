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
import { Plus, Search, Eye, Edit, Download, Truck, CheckCircle, Clock, AlertTriangle } from "lucide-react"

interface EWayBill {
  id: string
  ewbNumber: string
  invoiceNumber: string
  date: string
  validUpto: string
  consignor: {
    name: string
    address: string
    gstin: string
    place: string
    pincode: string
  }
  consignee: {
    name: string
    address: string
    gstin: string
    place: string
    pincode: string
  }
  transporter: {
    name: string
    id: string
    docNo: string
    docDate: string
  }
  vehicle: {
    number: string
    type: string
  }
  goods: {
    description: string
    hsnCode: string
    quantity: number
    value: number
    taxableValue: number
    cgst: number
    sgst: number
    igst: number
    totalValue: number
  }
  distance: number
  status: "generated" | "in-transit" | "delivered" | "cancelled"
}

const sampleEWayBills: EWayBill[] = [
  {
    id: "1",
    ewbNumber: "EWB-2024-001",
    invoiceNumber: "INV-2024-001",
    date: "2024-01-20",
    validUpto: "2024-01-27",
    consignor: {
      name: "PrintERP Solutions",
      address: "123 Print Street, Mumbai",
      gstin: "27PRINT1234E1Z5",
      place: "Mumbai",
      pincode: "400001",
    },
    consignee: {
      name: "ABC Corporation",
      address: "123 Business Street, Mumbai",
      gstin: "27ABCDE1234F1Z5",
      place: "Mumbai",
      pincode: "400001",
    },
    transporter: {
      name: "Fast Logistics",
      id: "TRANS123",
      docNo: "LR-001",
      docDate: "2024-01-20",
    },
    vehicle: {
      number: "MH-01-AB-1234",
      type: "Regular",
    },
    goods: {
      description: "Printed Materials",
      hsnCode: "4911",
      quantity: 1500,
      value: 4000,
      taxableValue: 4000,
      cgst: 360,
      sgst: 360,
      igst: 0,
      totalValue: 4720,
    },
    distance: 25,
    status: "in-transit",
  },
  {
    id: "2",
    ewbNumber: "EWB-2024-002",
    invoiceNumber: "INV-2024-002",
    date: "2024-01-22",
    validUpto: "2024-01-29",
    consignor: {
      name: "PrintERP Solutions",
      address: "123 Print Street, Mumbai",
      gstin: "27PRINT1234E1Z5",
      place: "Mumbai",
      pincode: "400001",
    },
    consignee: {
      name: "XYZ Limited",
      address: "456 Corporate Avenue, Delhi",
      gstin: "07XYZAB5678C1D2",
      place: "Delhi",
      pincode: "110001",
    },
    transporter: {
      name: "Express Transport",
      id: "TRANS456",
      docNo: "LR-002",
      docDate: "2024-01-22",
    },
    vehicle: {
      number: "DL-01-CD-5678",
      type: "Regular",
    },
    goods: {
      description: "Marketing Brochures",
      hsnCode: "4911",
      quantity: 2000,
      value: 8000,
      taxableValue: 8000,
      cgst: 0,
      sgst: 0,
      igst: 1440,
      totalValue: 9440,
    },
    distance: 1400,
    status: "generated",
  },
]

export default function EWayBillsPage() {
  const [ewayBills, setEWayBills] = useState<EWayBill[]>(sampleEWayBills)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedEWayBill, setSelectedEWayBill] = useState<EWayBill | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const { toast } = useToast()

  const filteredEWayBills = ewayBills.filter((ewb) => {
    const matchesSearch =
      ewb.ewbNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ewb.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ewb.consignee.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || ewb.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="w-4 h-4" />
      case "in-transit":
        return <Truck className="w-4 h-4" />
      case "cancelled":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "delivered":
        return "default"
      case "in-transit":
        return "secondary"
      case "cancelled":
        return "destructive"
      default:
        return "outline"
    }
  }

  const handleCreateEWayBill = () => {
    toast({
      title: "Success",
      description: "E-Way Bill generated successfully",
    })
    setIsCreateDialogOpen(false)
  }

  const handleDownloadPDF = (ewb: EWayBill) => {
    toast({
      title: "Download Started",
      description: `PDF for ${ewb.ewbNumber} is being generated`,
    })
  }

  const handleUpdateStatus = (ewbId: string, newStatus: EWayBill["status"]) => {
    setEWayBills((prev) => prev.map((ewb) => (ewb.id === ewbId ? { ...ewb, status: newStatus } : ewb)))
    toast({
      title: "Status Updated",
      description: "E-Way Bill status has been updated",
    })
  }

  const totalEWayBills = ewayBills.length
  const inTransit = ewayBills.filter((ewb) => ewb.status === "in-transit").length
  const delivered = ewayBills.filter((ewb) => ewb.status === "delivered").length
  const totalValue = ewayBills.reduce((sum, ewb) => sum + ewb.goods.totalValue, 0)

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">E-Way Bills</h1>
            <p className="text-gray-600">Generate and track e-way bills for goods transportation</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto">
                <Plus className="w-4 h-4 mr-2" />
                Generate E-Way Bill
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Generate E-Way Bill</DialogTitle>
                <DialogDescription>Create a new e-way bill for goods transportation</DialogDescription>
              </DialogHeader>
              <CreateEWayBillForm onSubmit={handleCreateEWayBill} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total E-Way Bills</CardTitle>
              <Truck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalEWayBills}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Transit</CardTitle>
              <Truck className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{inTransit}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Delivered</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{delivered}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <Truck className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalValue.toLocaleString()}</div>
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
                  placeholder="Search by E-Way Bill number, invoice, or consignee..."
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
                  <SelectItem value="generated">Generated</SelectItem>
                  <SelectItem value="in-transit">In Transit</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* E-Way Bills Table */}
        <Card>
          <CardHeader>
            <CardTitle>E-Way Bills</CardTitle>
            <CardDescription>{filteredEWayBills.length} e-way bills found</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>E-Way Bill #</TableHead>
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Consignee</TableHead>
                    <TableHead>Vehicle #</TableHead>
                    <TableHead>Distance</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Valid Upto</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEWayBills.map((ewb) => (
                    <TableRow key={ewb.id}>
                      <TableCell className="font-medium">{ewb.ewbNumber}</TableCell>
                      <TableCell>{ewb.invoiceNumber}</TableCell>
                      <TableCell>{ewb.consignee.name}</TableCell>
                      <TableCell>{ewb.vehicle.number}</TableCell>
                      <TableCell>{ewb.distance} km</TableCell>
                      <TableCell>₹{ewb.goods.totalValue.toLocaleString()}</TableCell>
                      <TableCell>{ewb.validUpto}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(ewb.status)}>
                          {getStatusIcon(ewb.status)}
                          <span className="ml-1 capitalize">{ewb.status.replace("-", " ")}</span>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => setSelectedEWayBill(ewb)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDownloadPDF(ewb)}>
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* E-Way Bill Details Dialog */}
        <Dialog open={!!selectedEWayBill} onOpenChange={() => setSelectedEWayBill(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>E-Way Bill Details</DialogTitle>
              <DialogDescription>
                {selectedEWayBill?.ewbNumber} - {selectedEWayBill?.consignee.name}
              </DialogDescription>
            </DialogHeader>
            {selectedEWayBill && <EWayBillDetailsView ewayBill={selectedEWayBill} />}
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  )
}

function CreateEWayBillForm({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="invoice">Invoice</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select invoice" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="INV-2024-001">INV-2024-001 - ABC Corporation</SelectItem>
              <SelectItem value="INV-2024-002">INV-2024-002 - XYZ Limited</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="transportMode">Transport Mode</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select transport mode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="road">Road</SelectItem>
              <SelectItem value="rail">Rail</SelectItem>
              <SelectItem value="air">Air</SelectItem>
              <SelectItem value="ship">Ship</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Transporter Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="transporterName">Transporter Name</Label>
            <Input placeholder="Enter transporter name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="transporterId">Transporter ID</Label>
            <Input placeholder="Enter transporter ID" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="docNo">Document Number</Label>
            <Input placeholder="Enter document number" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="docDate">Document Date</Label>
            <Input type="date" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Vehicle Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="vehicleNumber">Vehicle Number</Label>
            <Input placeholder="Enter vehicle number" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="vehicleType">Vehicle Type</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select vehicle type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="regular">Regular</SelectItem>
                <SelectItem value="over-dimensional-cargo">Over Dimensional Cargo</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="distance">Approximate Distance (km)</Label>
        <Input type="number" placeholder="Enter distance in kilometers" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="remarks">Remarks (Optional)</Label>
        <Textarea placeholder="Additional remarks..." rows={3} />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button type="button" onClick={onSubmit}>
          Generate E-Way Bill
        </Button>
      </div>
    </div>
  )
}

function EWayBillDetailsView({ ewayBill }: { ewayBill: EWayBill }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b pb-4">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold">E-WAY BILL</h2>
            <p className="text-lg">{ewayBill.ewbNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Generated on: {ewayBill.date}</p>
            <p className="text-sm text-gray-600">Valid upto: {ewayBill.validUpto}</p>
          </div>
        </div>
      </div>

      {/* Consignor & Consignee */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-medium text-gray-900 mb-2">Consignor Details:</h3>
          <div className="text-sm space-y-1">
            <p className="font-medium">{ewayBill.consignor.name}</p>
            <p className="text-gray-600">{ewayBill.consignor.address}</p>
            <p className="text-gray-600">GSTIN: {ewayBill.consignor.gstin}</p>
            <p className="text-gray-600">Place: {ewayBill.consignor.place}</p>
            <p className="text-gray-600">Pincode: {ewayBill.consignor.pincode}</p>
          </div>
        </div>
        <div>
          <h3 className="font-medium text-gray-900 mb-2">Consignee Details:</h3>
          <div className="text-sm space-y-1">
            <p className="font-medium">{ewayBill.consignee.name}</p>
            <p className="text-gray-600">{ewayBill.consignee.address}</p>
            <p className="text-gray-600">GSTIN: {ewayBill.consignee.gstin}</p>
            <p className="text-gray-600">Place: {ewayBill.consignee.place}</p>
            <p className="text-gray-600">Pincode: {ewayBill.consignee.pincode}</p>
          </div>
        </div>
      </div>

      {/* Transport Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-medium text-gray-900 mb-2">Transporter Details:</h3>
          <div className="text-sm space-y-1">
            <p>
              <span className="text-gray-600">Name:</span> {ewayBill.transporter.name}
            </p>
            <p>
              <span className="text-gray-600">ID:</span> {ewayBill.transporter.id}
            </p>
            <p>
              <span className="text-gray-600">Doc No:</span> {ewayBill.transporter.docNo}
            </p>
            <p>
              <span className="text-gray-600">Doc Date:</span> {ewayBill.transporter.docDate}
            </p>
          </div>
        </div>
        <div>
          <h3 className="font-medium text-gray-900 mb-2">Vehicle Details:</h3>
          <div className="text-sm space-y-1">
            <p>
              <span className="text-gray-600">Vehicle Number:</span> {ewayBill.vehicle.number}
            </p>
            <p>
              <span className="text-gray-600">Vehicle Type:</span> {ewayBill.vehicle.type}
            </p>
            <p>
              <span className="text-gray-600">Distance:</span> {ewayBill.distance} km
            </p>
          </div>
        </div>
      </div>

      {/* Goods Details */}
      <div>
        <h3 className="font-medium text-gray-900 mb-4">Goods Details</h3>
        <div className="border rounded-lg p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p>
                <span className="text-gray-600">Description:</span> {ewayBill.goods.description}
              </p>
              <p>
                <span className="text-gray-600">HSN Code:</span> {ewayBill.goods.hsnCode}
              </p>
              <p>
                <span className="text-gray-600">Quantity:</span> {ewayBill.goods.quantity}
              </p>
            </div>
            <div>
              <p>
                <span className="text-gray-600">Taxable Value:</span> ₹{ewayBill.goods.taxableValue.toLocaleString()}
              </p>
              <p>
                <span className="text-gray-600">CGST:</span> ₹{ewayBill.goods.cgst.toLocaleString()}
              </p>
              <p>
                <span className="text-gray-600">SGST:</span> ₹{ewayBill.goods.sgst.toLocaleString()}
              </p>
              {ewayBill.goods.igst > 0 && (
                <p>
                  <span className="text-gray-600">IGST:</span> ₹{ewayBill.goods.igst.toLocaleString()}
                </p>
              )}
              <p className="font-medium">
                <span className="text-gray-600">Total Value:</span> ₹{ewayBill.goods.totalValue.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="border-t pt-4">
        <div className="flex items-center justify-between">
          <span className="font-medium">Current Status:</span>
          <Badge
            variant={
              ewayBill.status === "delivered" ? "default" : ewayBill.status === "in-transit" ? "secondary" : "outline"
            }
          >
            {ewayBill.status === "delivered" && <CheckCircle className="w-4 h-4 mr-1" />}
            {ewayBill.status === "in-transit" && <Truck className="w-4 h-4 mr-1" />}
            {ewayBill.status === "generated" && <Clock className="w-4 h-4 mr-1" />}
            {ewayBill.status.replace("-", " ").toUpperCase()}
          </Badge>
        </div>
      </div>
    </div>
  )
}
