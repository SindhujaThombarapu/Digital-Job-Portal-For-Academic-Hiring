"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { AuthGuard, useAuth } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Save, User } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface Profile {
  name: string
  email: string
  institution: string
  position: string
  researchInterests: string
  teachingPhilosophy: string
  publications: string
  experience: string
}

export default function ProfilePage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [profile, setProfile] = useState<Profile>({
    name: user?.name || "",
    email: user?.email || "",
    institution: user?.institution || "",
    position: "",
    researchInterests: "",
    teachingPhilosophy: "",
    publications: "",
    experience: "",
  })

  useEffect(() => {
    // Load saved profile
    const savedProfile = localStorage.getItem(`profile_${user?.email}`)
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile))
    }
  }, [user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Save profile
    localStorage.setItem(`profile_${user?.email}`, JSON.stringify(profile))

    toast({
      title: "Profile Updated",
      description: "Your academic profile has been successfully updated.",
    })

    setIsLoading(false)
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
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center gap-2">
                <User className="h-6 w-6 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900">Academic Profile</h1>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>Complete Your Academic Profile</CardTitle>
              <CardDescription>
                A complete profile helps recruiters understand your background and increases your chances of being
                selected.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      required
                      disabled
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="institution">Current Institution</Label>
                    <Input
                      id="institution"
                      placeholder="University of Excellence"
                      value={profile.institution}
                      onChange={(e) => setProfile({ ...profile, institution: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="position">Current Position</Label>
                    <Input
                      id="position"
                      placeholder="e.g., Postdoctoral Researcher, PhD Candidate"
                      value={profile.position}
                      onChange={(e) => setProfile({ ...profile, position: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="researchInterests">Research Interests</Label>
                  <Textarea
                    id="researchInterests"
                    placeholder="Describe your research areas, methodologies, and interests..."
                    className="min-h-24"
                    value={profile.researchInterests}
                    onChange={(e) => setProfile({ ...profile, researchInterests: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Professional Experience</Label>
                  <Textarea
                    id="experience"
                    placeholder="Describe your relevant academic and professional experience..."
                    className="min-h-24"
                    value={profile.experience}
                    onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="publications">Key Publications</Label>
                  <Textarea
                    id="publications"
                    placeholder="List your most important publications, awards, and achievements..."
                    className="min-h-24"
                    value={profile.publications}
                    onChange={(e) => setProfile({ ...profile, publications: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="teachingPhilosophy">Teaching Philosophy</Label>
                  <Textarea
                    id="teachingPhilosophy"
                    placeholder="Describe your approach to teaching and mentoring students..."
                    className="min-h-24"
                    value={profile.teachingPhilosophy}
                    onChange={(e) => setProfile({ ...profile, teachingPhilosophy: e.target.value })}
                  />
                </div>

                <div className="flex items-center gap-4 pt-6">
                  <Button type="submit" disabled={isLoading}>
                    <Save className="h-4 w-4 mr-2" />
                    {isLoading ? "Saving..." : "Save Profile"}
                  </Button>
                  <p className="text-sm text-gray-500">
                    Your profile information will be included with your job applications.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}
