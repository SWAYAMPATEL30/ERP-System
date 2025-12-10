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
import { Plus, Search, Eye, Edit, Phone, Mail, MapPin, Building, Users, TrendingUp } from "lucide-react"

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  gstin: string
  contactPerson: string
  businessType: string
  totalOrders: number
  totalValue: number
  lastOrderDate: string
  status: "active" | "inactive" | "blocked"
  paymentTerms: string
  creditLimit: number
}

const sampleCustomers: Customer[] = [
  {
    id: "1",
    name: "ABC Corporation",
    email: "accounts@abccorp.com",
    phone: "+91 98765 43210",
    address: "123 Business Street",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
    gstin: "27ABCDE1234F1Z5",
    contactPerson: "Rajesh Kumar",
    businessType: "Manufacturing",
    totalOrders: 15,
    totalValue: 125000,
    lastOrderDate: "2024-01-20",
    status: "active",
    paymentTerms: "Net 30",
    creditLimit: 200000,
  },
  {
    id: "2",
    name: "XYZ Limited",
    email: "billing@xyzltd.com",
    phone: "+91 87654 32109",
    address: "456 Corporate Avenue",
    city: "Delhi",
    state: "Delhi",
    pincode: "110001",
    gstin: "07XYZAB5678C1D2",
    contactPerson: "Priya Sharma",
    businessType: "Services",
    totalOrders: 8,
    totalValue: 85000,
    lastOrderDate: "2024-01-18",
    status: "active",
    paymentTerms: "Net 15",
    creditLimit: 150000,
  },
  {
    id: "3",
    name: "Tech Solutions Pvt Ltd",
    email: "orders@techsolutions.com",
    phone: "+91 76543 21098",
    address: "789 Tech Park",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560001",
    gstin: "29TECHSO1234L1M2",
    contactPerson: "Amit Patel",
    businessType: "Technology",
    totalOrders: 12,
    totalValue: 95000,
    lastOrderDate: "2024-01-15",
    status: "active",
    paymentTerms: "Net 45",
    creditLimit: 180000,
  },
  {
    id: "4",
    name: "Print Media House",
    email: "contact@printmedia.com",
    phone: "+91 65432 10987",
    address: "321 Media Street",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600001",
    gstin: "33PRINTM1234N1O2",
    contactPerson: "Sunita Reddy",
    businessType: "Media",
    totalOrders: 6,
    totalValue: 45000,
    lastOrderDate: "2024-01-10",
    status: "inactive",
    paymentTerms: "Net 30",
    creditLimit: 100000,
  },
]

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(sampleCustomers)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const { toast } = useToast()

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      customer.gstin.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || customer.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleCreateCustomer = () => {
    toast({
      title: "Success",
      description: "Customer created successfully",
    })
    setIsCreateDialogOpen(false)
  }

  const handleUpdateStatus = (customerId: string, newStatus: Customer["status"]) => {
    setCustomers((prev) =>
      prev.map((customer) => (customer.id === customerId ? { ...customer, status: newStatus } : customer)),
    )
    toast({
      title: "Status Updated",
      description: "Customer status has been updated successfully",
    })
  }

  const totalCustomers = customers.length
  const activeCustomers = customers.filter((c) => c.status === "active").length
  const totalRevenue = customers.reduce((sum, c) => sum + c.totalValue, 0)
  const avgOrderValue = totalRevenue / customers.reduce((sum, c) => sum + c.totalOrders, 0)

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Customers</h1>
            <p className="text-gray-600">Manage your customer database and relationships</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto">
                <Plus className="w-4 h-4 mr-2" />
                Add Customer
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Customer</DialogTitle>
                <DialogDescription>Create a new customer profile</DialogDescription>
              </DialogHeader>
              <CreateCustomerForm onSubmit={handleCreateCustomer} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCustomers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeCustomers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalRevenue.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{Math.round(avgOrderValue).toLocaleString()}</div>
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
                  placeholder="Search by name, email, phone, or GSTIN..."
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
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="blocked">Blocked</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Customers Table */}
        <Card>
          <CardHeader>
            <CardTitle>Customers</CardTitle>
            <CardDescription>{filteredCustomers.length} customers found</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>GSTIN</TableHead>
                    <TableHead>Orders</TableHead>
                    <TableHead>Total Value</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{customer.name}</div>
                          <div className="text-sm text-gray-600">{customer.contactPerson}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center text-sm">
                            <Mail className="w-3 h-3 mr-1" />
                            {customer.email}
                          </div>
                          <div className="flex items-center text-sm">
                            <Phone className="w-3 h-3 mr-1" />
                            {customer.phone}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm">
                          <MapPin className="w-3 h-3 mr-1" />
                          {customer.city}, {customer.state}
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{customer.gstin}</TableCell>
                      <TableCell>{customer.totalOrders}</TableCell>
                      <TableCell>₹{customer.totalValue.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            customer.status === "active"
                              ? "default"
                              : customer.status === "inactive"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {customer.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => setSelectedCustomer(customer)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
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

        {/* Customer Details Dialog */}
        <Dialog open={!!selectedCustomer} onOpenChange={() => setSelectedCustomer(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Customer Details</DialogTitle>
              <DialogDescription>
                {selectedCustomer?.name} - {selectedCustomer?.contactPerson}
              </DialogDescription>
            </DialogHeader>
            {selectedCustomer && <CustomerDetailsView customer={selectedCustomer} />}
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  )
}

function CreateCustomerForm({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Company Name *</Label>
          <Input id="name" placeholder="Enter company name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contactPerson">Contact Person *</Label>
          <Input id="contactPerson" placeholder="Enter contact person name" required />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" placeholder="Enter email address" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone *</Label>
          <Input id="phone" placeholder="Enter phone number" required />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address *</Label>
        <Textarea id="address" placeholder="Enter complete address" rows={3} required />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">City *</Label>
          <Input id="city" placeholder="Enter city" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="state">State *</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="maharashtra">Maharashtra</SelectItem>
              <SelectItem value="delhi">Delhi</SelectItem>
              <SelectItem value="karnataka">Karnataka</SelectItem>
              <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
              <SelectItem value="gujarat">Gujarat</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="pincode">Pincode *</Label>
          <Input id="pincode" placeholder="Enter pincode" required />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="gstin">GSTIN</Label>
          <Input id="gstin" placeholder="Enter GSTIN" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="businessType">Business Type</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select business type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="manufacturing">Manufacturing</SelectItem>
              <SelectItem value="services">Services</SelectItem>
              <SelectItem value="trading">Trading</SelectItem>
              <SelectItem value="technology">Technology</SelectItem>
              <SelectItem value="media">Media</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <Label htmlFor="creditLimit">Credit Limit</Label>
          <Input id="creditLimit" type="number" placeholder="Enter credit limit" />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button type="button" onClick={onSubmit}>
          Create Customer
        </Button>
      </div>
    </div>
  )
}

function CustomerDetailsView({ customer }: { customer: Customer }) {
  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-medium text-gray-900 mb-4">Company Information</h3>
          <div className="space-y-3">
            <div className="flex items-center">
              <Building className="w-4 h-4 mr-2 text-gray-500" />
              <div>
                <div className="font-medium">{customer.name}</div>
                <div className="text-sm text-gray-600">{customer.businessType}</div>
              </div>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-2 text-gray-500" />
              <div>
                <div className="font-medium">{customer.contactPerson}</div>
                <div className="text-sm text-gray-600">Contact Person</div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h3 className="font-medium text-gray-900 mb-4">Contact Information</h3>
          <div className="space-y-3">
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2 text-gray-500" />
              <div>
                <div className="font-medium">{customer.email}</div>
                <div className="text-sm text-gray-600">Email</div>
              </div>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2 text-gray-500" />
              <div>
                <div className="font-medium">{customer.phone}</div>
                <div className="text-sm text-gray-600">Phone</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Address Information */}
      <div>
        <h3 className="font-medium text-gray-900 mb-4">Address Information</h3>
        <div className="flex items-start">
          <MapPin className="w-4 h-4 mr-2 text-gray-500 mt-1" />
          <div>
            <div className="font-medium">{customer.address}</div>
            <div className="text-sm text-gray-600">
              {customer.city}, {customer.state} - {customer.pincode}
            </div>
          </div>
        </div>
      </div>

      {/* Business Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-medium text-gray-900 mb-4">Business Details</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">GSTIN:</span>
              <span className="font-mono">{customer.gstin}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Payment Terms:</span>
              <span>{customer.paymentTerms}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Credit Limit:</span>
              <span>₹{customer.creditLimit.toLocaleString()}</span>
            </div>
          </div>
        </div>
        <div>
          <h3 className="font-medium text-gray-900 mb-4">Order Statistics</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Orders:</span>
              <span className="font-medium">{customer.totalOrders}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Value:</span>
              <span className="font-medium">₹{customer.totalValue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Last Order:</span>
              <span>{customer.lastOrderDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Avg Order Value:</span>
              <span>₹{Math.round(customer.totalValue / customer.totalOrders).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="border-t pt-4">
        <div className="flex items-center justify-between">
          <span className="font-medium">Customer Status:</span>
          <Badge
            variant={
              customer.status === "active" ? "default" : customer.status === "inactive" ? "secondary" : "destructive"
            }
          >
            {customer.status.toUpperCase()}
          </Badge>
        </div>
      </div>
    </div>
  )
}
