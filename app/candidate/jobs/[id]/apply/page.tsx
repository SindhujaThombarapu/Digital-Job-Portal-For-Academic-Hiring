"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { AuthGuard, useAuth } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Send } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface Job {
  id: string
  title: string
  department: string
}

export default function ApplyJobPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const jobId = params.id as string
  const [job, setJob] = useState<Job | null>(null)
  const [coverLetter, setCoverLetter] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Load job details
    const jobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    const currentJob = jobs.find((j: Job) => j.id === jobId)
    setJob(currentJob)

    // Check if already applied
    const userApplications = JSON.parse(localStorage.getItem(`applications_${user?.email}`) || "[]")
    const hasApplied = userApplications.some((app: any) => app.jobId === jobId)

    if (hasApplied) {
      toast({
        title: "Already Applied",
        description: "You have already submitted an application for this position.",
        variant: "destructive",
      })
      router.push(`/candidate/jobs/${jobId}`)
    }
  }, [jobId, user, router, toast])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Create application
    const newApplication = {
      id: Date.now().toString(),
      jobId: jobId,
      jobTitle: job?.title || "",
      status: "pending",
      appliedDate: new Date().toISOString().split("T")[0],
      coverLetter: coverLetter,
      candidateName: user?.name || "",
      email: user?.email || "",
    }

    // Save to user's applications
    const userApplications = JSON.parse(localStorage.getItem(`applications_${user?.email}`) || "[]")
    userApplications.push(newApplication)
    localStorage.setItem(`applications_${user?.email}`, JSON.stringify(userApplications))

    // Update job application count
    const jobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    const updatedJobs = jobs.map((j: any) => (j.id === jobId ? { ...j, applications: j.applications + 1 } : j))
    localStorage.setItem("jobs", JSON.stringify(updatedJobs))

    toast({
      title: "Application Submitted!",
      description: "Your application has been successfully submitted. You will be notified of any updates.",
    })

    setTimeout(() => {
      router.push("/candidate/applications")
    }, 1000)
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
              <Link href={`/candidate/jobs/${jobId}`}>
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Job Details
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Apply for Position</h1>
                <p className="text-gray-600">
                  {job.title} - {job.department}
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Submit Your Application</CardTitle>
              <CardDescription>
                Complete your application for {job.title}. Make sure to highlight your relevant experience and
                qualifications.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="coverLetter">Cover Letter *</Label>
                  <Textarea
                    id="coverLetter"
                    placeholder="Write a compelling cover letter explaining why you're the perfect fit for this position. Include your relevant experience, research interests, and what you can contribute to the department..."
                    className="min-h-64"
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    required
                  />
                  <p className="text-sm text-gray-500">
                    Tip: Tailor your cover letter to the specific position and institution. Mention specific research
                    interests and how they align with the department's goals.
                  </p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Application Checklist</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>✓ Cover letter explaining your fit for the position</li>
                    <li>✓ CV/Resume (will be attached from your profile)</li>
                    <li>✓ Research statement (from your profile)</li>
                    <li>✓ Teaching philosophy (from your profile)</li>
                  </ul>
                  <p className="text-xs text-blue-700 mt-2">
                    Make sure your profile is complete before submitting your application.
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <Link href="/candidate/profile">
                    <Button type="button" variant="outline">
                      Review Profile
                    </Button>
                  </Link>
                  <Button type="submit" disabled={isLoading || !coverLetter.trim()}>
                    <Send className="h-4 w-4 mr-2" />
                    {isLoading ? "Submitting..." : "Submit Application"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
