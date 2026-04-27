"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { AuthGuard, useAuth } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Calendar, Users, Building2, DollarSign } from "lucide-react"
import Link from "next/link"

interface Job {
  id: string
  title: string
  department: string
  location: string
  type: string
  description: string
  requirements: string
  salary?: string
  deadline: string
  applications: number
  postedDate: string
}

export default function JobDetailsPage() {
  const params = useParams()
  const { user } = useAuth()
  const jobId = params.id as string
  const [job, setJob] = useState<Job | null>(null)
  const [hasApplied, setHasApplied] = useState(false)

  useEffect(() => {
    // Load job details
    const jobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    const currentJob = jobs.find((j: Job) => j.id === jobId)
    setJob(currentJob)

    // Check if user has applied
    const userApplications = JSON.parse(localStorage.getItem(`applications_${user?.email}`) || "[]")
    setHasApplied(userApplications.some((app: any) => app.jobId === jobId))
  }, [jobId, user])

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "tenure-track":
        return "Tenure Track"
      case "visiting":
        return "Visiting Position"
      case "postdoc":
        return "Postdoctoral"
      case "lecturer":
        return "Lecturer"
      default:
        return type
    }
  }

  if (!job) {
    return (
      <AuthGuard allowedRoles={["candidate"]}>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard allowedRoles={["candidate"]}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <Link href="/candidate">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Jobs
                </Button>
              </Link>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
                <p className="text-gray-600">{job.department}</p>
              </div>
              {!hasApplied && (
                <Link href={`/candidate/jobs/${job.id}/apply`}>
                  <Button size="lg">Apply for this Position</Button>
                </Link>
              )}
              {hasApplied && <Badge className="bg-green-100 text-green-800 px-4 py-2">Application Submitted</Badge>}
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Job Overview */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">{job.title}</CardTitle>
                  <CardDescription className="text-lg">{job.department}</CardDescription>
                </div>
                <Badge variant="outline" className="text-sm px-3 py-1">
                  {getTypeLabel(job.type)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="h-5 w-5" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="h-5 w-5" />
                    <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users className="h-5 w-5" />
                    <span>{job.applications} applications received</span>
                  </div>
                </div>
                <div className="space-y-4">
                  {job.salary && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <DollarSign className="h-5 w-5" />
                      <span>{job.salary}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-gray-600">
                    <Building2 className="h-5 w-5" />
                    <span>Posted: {new Date(job.postedDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Job Description */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Position Description</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{job.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Requirements & Qualifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{job.requirements}</p>
              </div>
            </CardContent>
          </Card>

          {/* Application CTA */}
          {!hasApplied && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">Ready to Apply?</h3>
                  <p className="text-gray-600 mb-4">
                    Submit your application for this position. Make sure your profile is complete before applying.
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <Link href="/candidate/profile">
                      <Button variant="outline">Update Profile</Button>
                    </Link>
                    <Link href={`/candidate/jobs/${job.id}/apply`}>
                      <Button size="lg">Apply Now</Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AuthGuard>
  )
}
