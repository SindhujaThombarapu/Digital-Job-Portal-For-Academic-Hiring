"use client"

import { useState, useEffect } from "react"
import { AuthGuard, useAuth } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Briefcase, FileText, TrendingUp, LogOut, Eye, Trash2, UserCheck, UserX, Calendar } from "lucide-react"

interface DashboardStats {
  totalUsers: number
  totalJobs: number
  totalApplications: number
  activeJobs: number
  pendingApplications: number
  recruiters: number
  candidates: number
}

interface User {
  email: string
  role: "admin" | "recruiter" | "candidate"
  name: string
  institution?: string
  joinDate: string
  status: "active" | "suspended"
}

interface Job {
  id: string
  title: string
  department: string
  location: string
  type: string
  status: "active" | "closed" | "draft"
  applications: number
  postedDate: string
  deadline: string
}

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalJobs: 0,
    totalApplications: 0,
    activeJobs: 0,
    pendingApplications: 0,
    recruiters: 0,
    candidates: 0,
  })
  const [users, setUsers] = useState<User[]>([])
  const [jobs, setJobs] = useState<Job[]>([])

  useEffect(() => {
    // Load and calculate stats
    const savedJobs = JSON.parse(localStorage.getItem("jobs") || "[]")
    setJobs(savedJobs)

    // Mock users data - in real app, this would come from a database
    const mockUsers: User[] = [
      {
        email: "admin@university.edu",
        role: "admin",
        name: "System Administrator",
        institution: "University System",
        joinDate: "2024-01-01",
        status: "active",
      },
      {
        email: "recruiter@stanford.edu",
        role: "recruiter",
        name: "Dr. Jane Smith",
        institution: "Stanford University",
        joinDate: "2024-01-15",
        status: "active",
      },
      {
        email: "recruiter@mit.edu",
        role: "recruiter",
        name: "Prof. Michael Johnson",
        institution: "MIT",
        joinDate: "2024-01-20",
        status: "active",
      },
      {
        email: "candidate@university.edu",
        role: "candidate",
        name: "Dr. Sarah Chen",
        institution: "Research University",
        joinDate: "2024-01-25",
        status: "active",
      },
      {
        email: "candidate2@college.edu",
        role: "candidate",
        name: "Prof. Michael Rodriguez",
        institution: "Liberal Arts College",
        joinDate: "2024-01-30",
        status: "active",
      },
    ]
    setUsers(mockUsers)

    // Calculate stats
    const totalApplications = savedJobs.reduce((sum: number, job: Job) => sum + job.applications, 0)
    const calculatedStats: DashboardStats = {
      totalUsers: mockUsers.length,
      totalJobs: savedJobs.length,
      totalApplications,
      activeJobs: savedJobs.filter((job: Job) => job.status === "active").length,
      pendingApplications: Math.floor(totalApplications * 0.7), // Mock pending applications
      recruiters: mockUsers.filter((u) => u.role === "recruiter").length,
      candidates: mockUsers.filter((u) => u.role === "candidate").length,
    }
    setStats(calculatedStats)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "suspended":
        return "bg-red-100 text-red-800"
      case "closed":
        return "bg-gray-100 text-gray-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-800"
      case "recruiter":
        return "bg-blue-100 text-blue-800"
      case "candidate":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <AuthGuard allowedRoles={["admin"]}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">System administration and analytics</p>
            </div>
            <Button variant="outline" onClick={logout}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Stats Overview */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Total Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{stats.totalUsers}</div>
                <p className="text-xs text-gray-500">
                  {stats.recruiters} recruiters, {stats.candidates} candidates
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                  <Briefcase className="h-4 w-4" />
                  Job Postings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{stats.totalJobs}</div>
                <p className="text-xs text-gray-500">{stats.activeJobs} active positions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Applications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{stats.totalApplications}</div>
                <p className="text-xs text-gray-500">{stats.pendingApplications} pending review</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Avg Applications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {stats.totalJobs > 0 ? Math.round(stats.totalApplications / stats.totalJobs) : 0}
                </div>
                <p className="text-xs text-gray-500">per job posting</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="users">User Management</TabsTrigger>
              <TabsTrigger value="jobs">Job Oversight</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {/* Users Tab */}
            <TabsContent value="users">
              <Card>
                <CardHeader>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Manage system users and their permissions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {users.map((user) => (
                      <div key={user.email} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{user.name}</h3>
                              <Badge className={getRoleColor(user.role)}>{user.role}</Badge>
                              <Badge className={getStatusColor(user.status)}>{user.status}</Badge>
                            </div>
                            <p className="text-gray-600 text-sm">{user.email}</p>
                            <p className="text-gray-500 text-sm">
                              {user.institution} • Joined {new Date(user.joinDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            {user.status === "active" ? (
                              <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
                                <UserX className="h-4 w-4 mr-1" />
                                Suspend
                              </Button>
                            ) : (
                              <Button variant="outline" size="sm" className="text-green-600 bg-transparent">
                                <UserCheck className="h-4 w-4 mr-1" />
                                Activate
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Jobs Tab */}
            <TabsContent value="jobs">
              <Card>
                <CardHeader>
                  <CardTitle>Job Posting Oversight</CardTitle>
                  <CardDescription>Monitor and manage all job postings in the system</CardDescription>
                </CardHeader>
                <CardContent>
                  {jobs.length === 0 ? (
                    <div className="text-center py-8">
                      <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">No job postings in the system yet</p>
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
                              </div>
                              <p className="text-gray-600 mb-2">
                                {job.department} • {job.location}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  Posted: {new Date(job.postedDate).toLocaleDateString()}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  Deadline: {new Date(job.deadline).toLocaleDateString()}
                                </span>
                                <span className="flex items-center gap-1">
                                  <FileText className="h-4 w-4" />
                                  {job.applications} applications
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-1" />
                                Review
                              </Button>
                              <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
                                <Trash2 className="h-4 w-4 mr-1" />
                                Remove
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Platform Activity</CardTitle>
                    <CardDescription>Key metrics and trends</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-blue-900">User Growth</p>
                        <p className="text-2xl font-bold text-blue-600">+{stats.totalUsers}</p>
                      </div>
                      <Users className="h-8 w-8 text-blue-600" />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-green-900">Job Postings</p>
                        <p className="text-2xl font-bold text-green-600">{stats.totalJobs}</p>
                      </div>
                      <Briefcase className="h-8 w-8 text-green-600" />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-purple-900">Applications</p>
                        <p className="text-2xl font-bold text-purple-600">{stats.totalApplications}</p>
                      </div>
                      <FileText className="h-8 w-8 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>System Health</CardTitle>
                    <CardDescription>Platform status and performance</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Active Users</span>
                      <Badge className="bg-green-100 text-green-800">
                        {users.filter((u) => u.status === "active").length} online
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Job Success Rate</span>
                      <Badge className="bg-blue-100 text-blue-800">
                        {stats.totalJobs > 0 ? Math.round((stats.totalApplications / stats.totalJobs) * 10) : 0}%
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">System Status</span>
                      <Badge className="bg-green-100 text-green-800">Operational</Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Data Integrity</span>
                      <Badge className="bg-green-100 text-green-800">Verified</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Latest system events and user actions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">New job posting: "Assistant Professor of Computer Science"</span>
                        <span className="text-xs text-gray-500 ml-auto">2 hours ago</span>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">New user registration: Dr. Sarah Chen</span>
                        <span className="text-xs text-gray-500 ml-auto">4 hours ago</span>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="h-2 w-2 bg-purple-500 rounded-full"></div>
                        <span className="text-sm">Application submitted for "Postdoc Research Fellow"</span>
                        <span className="text-xs text-gray-500 ml-auto">6 hours ago</span>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="h-2 w-2 bg-orange-500 rounded-full"></div>
                        <span className="text-sm">Job deadline approaching: "Visiting Professor Position"</span>
                        <span className="text-xs text-gray-500 ml-auto">1 day ago</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AuthGuard>
  )
}
