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
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import { Plus, Search, Eye, Edit, Clock, CheckCircle, AlertCircle, User } from "lucide-react"

interface JobCard {
  id: string
  jobNumber: string
  poNumber: string
  customer: string
  description: string
  quantity: number
  startDate: string
  dueDate: string
  assignedTo: string
  status: "pending" | "design" | "printing" | "binding" | "quality-check" | "completed"
  progress: number
  stages: Array<{
    name: string
    status: "pending" | "in-progress" | "completed"
    assignedTo?: string
    startTime?: string
    endTime?: string
  }>
}

const sampleJobCards: JobCard[] = [
  {
    id: "1",
    jobNumber: "JOB-2024-001",
    poNumber: "PO-2024-001",
    customer: "ABC Corporation",
    description: "Business Cards - 1000 pcs + Letterheads - 500 pcs",
    quantity: 1500,
    startDate: "2024-01-15",
    dueDate: "2024-01-25",
    assignedTo: "John Doe",
    status: "printing",
    progress: 60,
    stages: [
      { name: "Design", status: "completed", assignedTo: "Alice Smith", startTime: "09:00", endTime: "11:30" },
      { name: "Printing", status: "in-progress", assignedTo: "John Doe", startTime: "12:00" },
      { name: "Binding", status: "pending" },
      { name: "Quality Check", status: "pending" },
      { name: "Delivery", status: "pending" },
    ],
  },
  {
    id: "2",
    jobNumber: "JOB-2024-002",
    poNumber: "PO-2024-002",
    customer: "XYZ Limited",
    description: "Brochures - 2000 pcs",
    quantity: 2000,
    startDate: "2024-01-16",
    dueDate: "2024-01-26",
    assignedTo: "Mike Johnson",
    status: "design",
    progress: 25,
    stages: [
      { name: "Design", status: "in-progress", assignedTo: "Mike Johnson", startTime: "10:00" },
      { name: "Printing", status: "pending" },
      { name: "Binding", status: "pending" },
      { name: "Quality Check", status: "pending" },
      { name: "Delivery", status: "pending" },
    ],
  },
]

export default function JobCardsPage() {
  const [jobCards, setJobCards] = useState<JobCard[]>(sampleJobCards)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedJob, setSelectedJob] = useState<JobCard | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const { toast } = useToast()

  const filteredJobCards = jobCards.filter((job) => {
    const matchesSearch =
      job.jobNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.poNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || job.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      case "printing":
      case "binding":
      case "design":
        return <Clock className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "completed":
        return "default"
      case "printing":
      case "binding":
      case "design":
        return "secondary"
      case "quality-check":
        return "outline"
      default:
        return "destructive"
    }
  }

  const handleCreateJob = () => {
    toast({
      title: "Success",
      description: "Job card created successfully",
    })
    setIsCreateDialogOpen(false)
  }

  const handleUpdateStatus = (jobId: string, newStatus: JobCard["status"]) => {
    setJobCards((prev) =>
      prev.map((job) =>
        job.id === jobId
          ? {
              ...job,
              status: newStatus,
              progress:
                newStatus === "completed"
                  ? 100
                  : newStatus === "quality-check"
                    ? 80
                    : newStatus === "binding"
                      ? 60
                      : newStatus === "printing"
                        ? 40
                        : newStatus === "design"
                          ? 20
                          : 10,
            }
          : job,
      ),
    )
    toast({
      title: "Status Updated",
      description: "Job card status has been updated successfully",
    })
  }

  const activeJobs = jobCards.filter((job) => job.status !== "completed").length
  const completedJobs = jobCards.filter((job) => job.status === "completed").length
  const overdueJobs = jobCards.filter((job) => new Date(job.dueDate) < new Date() && job.status !== "completed").length

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Job Cards</h1>
            <p className="text-gray-600">Track production progress and manage job assignments</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Job Card
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Job Card</DialogTitle>
                <DialogDescription>Create a new job card from a purchase order</DialogDescription>
              </DialogHeader>
              <CreateJobForm onSubmit={handleCreateJob} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
              <Clock className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{activeJobs}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Jobs</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{completedJobs}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overdue Jobs</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{overdueJobs}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
              <User className="h-4 w-4 text-gray-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{jobCards.length}</div>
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
                  placeholder="Search by job number, PO, or customer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="printing">Printing</SelectItem>
                  <SelectItem value="binding">Binding</SelectItem>
                  <SelectItem value="quality-check">Quality Check</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Job Cards Table */}
        <Card>
          <CardHeader>
            <CardTitle>Job Cards</CardTitle>
            <CardDescription>{filteredJobCards.length} job cards found</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job Number</TableHead>
                  <TableHead>PO Number</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredJobCards.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="font-medium">{job.jobNumber}</TableCell>
                    <TableCell>{job.poNumber}</TableCell>
                    <TableCell>{job.customer}</TableCell>
                    <TableCell className="max-w-xs truncate">{job.description}</TableCell>
                    <TableCell>{job.dueDate}</TableCell>
                    <TableCell>{job.assignedTo}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={job.progress} className="w-16" />
                        <span className="text-sm">{job.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(job.status)}>
                        {getStatusIcon(job.status)}
                        <span className="ml-1 capitalize">{job.status.replace("-", " ")}</span>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => setSelectedJob(job)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Select onValueChange={(value) => handleUpdateStatus(job.id, value as JobCard["status"])}>
                          <SelectTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="design">Design</SelectItem>
                            <SelectItem value="printing">Printing</SelectItem>
                            <SelectItem value="binding">Binding</SelectItem>
                            <SelectItem value="quality-check">Quality Check</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Job Details Dialog */}
        <Dialog open={!!selectedJob} onOpenChange={() => setSelectedJob(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Job Card Details</DialogTitle>
              <DialogDescription>
                {selectedJob?.jobNumber} - {selectedJob?.customer}
              </DialogDescription>
            </DialogHeader>
            {selectedJob && <JobDetailsView job={selectedJob} />}
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  )
}

function CreateJobForm({ onSubmit }: { onSubmit: () => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="poNumber">Purchase Order</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select PO" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PO-2024-001">PO-2024-001 - ABC Corporation</SelectItem>
              <SelectItem value="PO-2024-002">PO-2024-002 - XYZ Limited</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="assignedTo">Assign To</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select operator" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="john-doe">John Doe</SelectItem>
              <SelectItem value="alice-smith">Alice Smith</SelectItem>
              <SelectItem value="mike-johnson">Mike Johnson</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Job Description</Label>
        <Textarea id="description" placeholder="Enter job description..." rows={3} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="startDate">Start Date</Label>
          <Input type="date" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="dueDate">Due Date</Label>
          <Input type="date" />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button type="button" onClick={onSubmit}>
          Create Job Card
        </Button>
      </div>
    </div>
  )
}

function JobDetailsView({ job }: { job: JobCard }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="font-medium text-gray-900">Job Information</h3>
          <p className="text-gray-600">Job Number: {job.jobNumber}</p>
          <p className="text-gray-600">PO Number: {job.poNumber}</p>
          <p className="text-gray-600">Customer: {job.customer}</p>
          <p className="text-gray-600">Quantity: {job.quantity}</p>
        </div>
        <div>
          <h3 className="font-medium text-gray-900">Timeline</h3>
          <p className="text-gray-600">Start Date: {job.startDate}</p>
          <p className="text-gray-600">Due Date: {job.dueDate}</p>
          <p className="text-gray-600">Assigned To: {job.assignedTo}</p>
        </div>
      </div>

      <div>
        <h3 className="font-medium text-gray-900 mb-4">Description</h3>
        <p className="text-gray-600">{job.description}</p>
      </div>

      <div>
        <h3 className="font-medium text-gray-900 mb-4">Production Stages</h3>
        <div className="space-y-3">
          {job.stages.map((stage, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <div
                  className={`w-3 h-3 rounded-full ${
                    stage.status === "completed"
                      ? "bg-green-500"
                      : stage.status === "in-progress"
                        ? "bg-blue-500"
                        : "bg-gray-300"
                  }`}
                />
                <div>
                  <div className="font-medium">{stage.name}</div>
                  {stage.assignedTo && <div className="text-sm text-gray-600">Assigned to: {stage.assignedTo}</div>}
                </div>
              </div>
              <div className="text-right">
                <Badge
                  variant={
                    stage.status === "completed" ? "default" : stage.status === "in-progress" ? "secondary" : "outline"
                  }
                >
                  {stage.status.replace("-", " ")}
                </Badge>
                {stage.startTime && (
                  <div className="text-xs text-gray-500 mt-1">
                    {stage.startTime} {stage.endTime && `- ${stage.endTime}`}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="flex items-center justify-between">
          <span className="font-medium">Overall Progress:</span>
          <div className="flex items-center gap-2">
            <Progress value={job.progress} className="w-32" />
            <span className="text-sm font-medium">{job.progress}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
