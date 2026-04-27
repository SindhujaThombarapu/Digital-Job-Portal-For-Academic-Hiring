"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Download, Eye, Star, StarOff } from "lucide-react"
import Link from "next/link"

interface Application {
  id: string
  candidateName: string
  email: string
  appliedDate: string
  status: "new" | "reviewed" | "shortlisted" | "rejected"
  coverLetter: string
  experience: string
  starred: boolean
}

export default function JobApplicationsPage() {
  const params = useParams()
  const jobId = params.id as string
  const [job, setJob] = useState<any>(null)
  const [applications, setApplications] = useState<Application[]>([])

  useEffect(() => {
    // Load job details
    const jobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    const currentJob = jobs.find((j: any) => j.id === jobId)
    setJob(currentJob)

    // Mock applications data
    const mockApplications: Application[] = [
      {
        id: "1",
        candidateName: "Dr. Sarah Chen",
        email: "sarah.chen@university.edu",
        appliedDate: "2024-01-25",
        status: "new",
        coverLetter: "I am excited to apply for this position...",
        experience: "5 years postdoc experience in machine learning",
        starred: false,
      },
      {
        id: "2",
        candidateName: "Prof. Michael Rodriguez",
        email: "m.rodriguez@college.edu",
        appliedDate: "2024-01-23",
        status: "reviewed",
        coverLetter: "My research in AI ethics aligns perfectly...",
        experience: "10 years teaching and research experience",
        starred: true,
      },
    ]
    setApplications(mockApplications)
  }, [jobId])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800"
      case "reviewed":
        return "bg-yellow-100 text-yellow-800"
      case "shortlisted":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const toggleStar = (applicationId: string) => {
    setApplications((apps) => apps.map((app) => (app.id === applicationId ? { ...app, starred: !app.starred } : app)))
  }

  if (!job) {
    return <div>Loading...</div>
  }

  return (
    <AuthGuard allowedRoles={["recruiter"]}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <Link href="/recruiter">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                <p className="text-gray-600">{applications.length} applications received</p>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Applications List */}
          <Card>
            <CardHeader>
              <CardTitle>Applications</CardTitle>
              <CardDescription>Review and manage applications for this position</CardDescription>
            </CardHeader>
            <CardContent>
              {applications.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">No applications received yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {applications.map((application) => (
                    <div key={application.id} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg">{application.candidateName}</h3>
                            <Badge className={getStatusColor(application.status)}>{application.status}</Badge>
                            {application.starred && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                          </div>
                          <p className="text-gray-600 mb-2">{application.email}</p>
                          <p className="text-sm text-gray-500 mb-2">{application.experience}</p>
                          <p className="text-sm text-gray-500">
                            Applied: {new Date(application.appliedDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => toggleStar(application.id)}>
                            {application.starred ? <StarOff className="h-4 w-4" /> : <Star className="h-4 w-4" />}
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            CV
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
