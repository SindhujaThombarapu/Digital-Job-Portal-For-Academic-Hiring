"use client"

import { useState, useEffect } from "react"
import { AuthGuard, useAuth } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Users, Eye, Edit, Trash2, LogOut } from "lucide-react"
import Link from "next/link"

interface Job {
  id: string
  title: string
  department: string
  location: string
  type: "tenure-track" | "visiting" | "postdoc" | "lecturer"
  status: "active" | "closed" | "draft"
  applications: number
  postedDate: string
  deadline: string
}

export default function RecruiterDashboard() {
  const { user, logout } = useAuth()
  const [jobs, setJobs] = useState<Job[]>([])

  useEffect(() => {
    // Load jobs from localStorage
    const savedJobs = localStorage.getItem("jobs")
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs))
    } else {
      // Mock data for demo
      const mockJobs: Job[] = [
        {
          id: "1",
          title: "Assistant Professor of Computer Science",
          department: "Computer Science",
          location: "Stanford, CA",
          type: "tenure-track",
          status: "active",
          applications: 23,
          postedDate: "2024-01-15",
          deadline: "2024-03-15",
        },
        {
          id: "2",
          title: "Postdoctoral Research Fellow - AI Ethics",
          department: "Philosophy",
          location: "Cambridge, MA",
          type: "postdoc",
          status: "active",
          applications: 12,
          postedDate: "2024-01-20",
          deadline: "2024-02-28",
        },
      ]
      setJobs(mockJobs)
      localStorage.setItem("jobs", JSON.stringify(mockJobs))
    }
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "closed":
        return "bg-gray-100 text-gray-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "tenure-track":
        return "Tenure Track"
      case "visiting":
        return "Visiting"
      case "postdoc":
        return "Postdoc"
      case "lecturer":
        return "Lecturer"
      default:
        return type
    }
  }

  return (
    <AuthGuard allowedRoles={["recruiter"]}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Recruiter Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user?.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/recruiter/jobs/new">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Post New Job
                </Button>
              </Link>
              <Button variant="outline" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Active Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {jobs.filter((job) => job.status === "active").length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {jobs.reduce((sum, job) => sum + job.applications, 0)}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Draft Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">
                  {jobs.filter((job) => job.status === "draft").length}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Closed Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-600">
                  {jobs.filter((job) => job.status === "closed").length}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Jobs List */}
          <Card>
            <CardHeader>
              <CardTitle>Your Job Postings</CardTitle>
              <CardDescription>Manage your active job postings and view applications</CardDescription>
            </CardHeader>
            <CardContent>
              {jobs.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">No job postings yet</p>
                  <Link href="/recruiter/jobs/new">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Post Your First Job
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {jobs.map((job) => (
                    <div key={job.id} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg">{job.title}</h3>
                            <Badge className={getStatusColor(job.status)}>{job.status}</Badge>
                            <Badge variant="outline">{getTypeLabel(job.type)}</Badge>
                          </div>
                          <p className="text-gray-600 mb-2">
                            {job.department} • {job.location}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span>Posted: {new Date(job.postedDate).toLocaleDateString()}</span>
                            <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {job.applications} applications
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link href={`/recruiter/jobs/${job.id}/applications`}>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </Link>
                          <Link href={`/recruiter/jobs/${job.id}/edit`}>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:text-red-700 bg-transparent"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
