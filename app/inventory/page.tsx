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
import { useToast } from "@/hooks/use-toast"
import { Plus, Search, Edit, AlertTriangle, Package, TrendingDown, TrendingUp } from "lucide-react"

interface InventoryItem {
  id: string
  name: string
  category: string
  currentStock: number
  minimumStock: number
  unit: string
  costPrice: number
  supplier: string
  lastUpdated: string
  status: "in-stock" | "low-stock" | "out-of-stock"
}

const sampleInventory: InventoryItem[] = [
  {
    id: "1",
    name: "A4 Paper - 80 GSM",
    category: "Paper",
    currentStock: 50,
    minimumStock: 100,
    unit: "reams",
    costPrice: 250,
    supplier: "Paper Supplies Co.",
    lastUpdated: "2024-01-15",
    status: "low-stock",
  },
  {
    id: "2",
    name: "Ink Cartridge - Black",
    category: "Ink",
    currentStock: 5,
    minimumStock: 10,
    unit: "pieces",
    costPrice: 1200,
    supplier: "Ink Solutions Ltd.",
    lastUpdated: "2024-01-14",
    status: "low-stock",
  },
  {
    id: "3",
    name: "Binding Wire - 3mm",
    category: "Binding",
    currentStock: 25,
    minimumStock: 15,
    unit: "kg",
    costPrice: 180,
    supplier: "Binding Materials Inc.",
    lastUpdated: "2024-01-13",
    status: "in-stock",
  },
  {
    id: "4",
    name: "Lamination Film - A4",
    category: "Lamination",
    currentStock: 0,
    minimumStock: 20,
    unit: "rolls",
    costPrice: 450,
    supplier: "Lamination Supplies",
    lastUpdated: "2024-01-12",
    status: "out-of-stock",
  },
]

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>(sampleInventory)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const { toast } = useToast()

  const filteredInventory = inventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const categories = [...new Set(inventory.map((item) => item.category))]

  const getStatusBadge = (item: InventoryItem) => {
    if (item.currentStock === 0) {
      return (
        <Badge variant="destructive">
          <AlertTriangle className="w-3 h-3 mr-1" />
          Out of Stock
        </Badge>
      )
    } else if (item.currentStock <= item.minimumStock) {
      return (
        <Badge variant="secondary">
          <TrendingDown className="w-3 h-3 mr-1" />
          Low Stock
        </Badge>
      )
    } else {
      return (
        <Badge variant="default">
          <TrendingUp className="w-3 h-3 mr-1" />
          In Stock
        </Badge>
      )
    }
  }

  const handleAddItem = () => {
    toast({
      title: "Success",
      description: "Inventory item added successfully",
    })
    setIsAddDialogOpen(false)
  }

  const handleUpdateStock = (id: string, newStock: number) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              currentStock: newStock,
              status: newStock === 0 ? "out-of-stock" : newStock <= item.minimumStock ? "low-stock" : "in-stock",
              lastUpdated: new Date().toISOString().split("T")[0],
            }
          : item,
      ),
    )
    toast({
      title: "Stock Updated",
      description: "Inventory stock has been updated successfully",
    })
  }

  const lowStockCount = inventory.filter((item) => item.status === "low-stock").length
  const outOfStockCount = inventory.filter((item) => item.status === "out-of-stock").length
  const totalValue = inventory.reduce((sum, item) => sum + item.currentStock * item.costPrice, 0)

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
            <p className="text-gray-600">Track and manage your raw materials and supplies</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Inventory Item</DialogTitle>
                <DialogDescription>Add a new item to your inventory</DialogDescription>
              </DialogHeader>
              <AddItemForm onSubmit={handleAddItem} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Items</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inventory.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
              <TrendingDown className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{lowStockCount}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{outOfStockCount}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalValue.toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by item name or supplier..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Inventory Table */}
        <Card>
          <CardHeader>
            <CardTitle>Inventory Items</CardTitle>
            <CardDescription>{filteredInventory.length} items found</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Current Stock</TableHead>
                  <TableHead>Min Stock</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Cost Price</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span>{item.currentStock}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const newStock = prompt(`Update stock for ${item.name}:`, item.currentStock.toString())
                            if (newStock !== null) {
                              handleUpdateStock(item.id, Number.parseInt(newStock) || 0)
                            }
                          }}
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>{item.minimumStock}</TableCell>
                    <TableCell>{item.unit}</TableCell>
                    <TableCell>₹{item.costPrice}</TableCell>
                    <TableCell>{item.supplier}</TableCell>
                    <TableCell>{getStatusBadge(item)}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}

function AddItemForm({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Item Name</Label>
          <Input id="name" placeholder="Enter item name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="paper">Paper</SelectItem>
              <SelectItem value="ink">Ink</SelectItem>
              <SelectItem value="binding">Binding</SelectItem>
              <SelectItem value="lamination">Lamination</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="currentStock">Current Stock</Label>
          <Input id="currentStock" type="number" placeholder="0" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="minimumStock">Minimum Stock</Label>
          <Input id="minimumStock" type="number" placeholder="0" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="unit">Unit</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select unit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pieces">Pieces</SelectItem>
              <SelectItem value="reams">Reams</SelectItem>
              <SelectItem value="kg">Kg</SelectItem>
              <SelectItem value="rolls">Rolls</SelectItem>
              <SelectItem value="boxes">Boxes</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="costPrice">Cost Price</Label>
          <Input id="costPrice" type="number" placeholder="0.00" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="supplier">Supplier</Label>
          <Input id="supplier" placeholder="Enter supplier name" />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button type="button" onClick={onSubmit}>
          Add Item
        </Button>
      </div>
    </div>
  )
}
