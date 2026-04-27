import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Users, Building2, BarChart3 } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">AcademicHire</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/signin">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-6 text-balance">
          Connect Academic Talent with Opportunities
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto text-pretty">
          The premier platform for academic hiring. Whether you're a university seeking exceptional faculty, or a
          scholar looking for your next opportunity, we bring together the academic community.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/auth/signup?role=candidate">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Find Academic Positions
            </Button>
          </Link>
          <Link href="/auth/signup?role=recruiter">
            <Button size="lg" variant="outline">
              Post Academic Jobs
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Designed for Academic Excellence</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardHeader>
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <CardTitle>For Candidates</CardTitle>
              <CardDescription>
                Create comprehensive academic profiles, showcase your research, and discover opportunities at top
                institutions.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Building2 className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <CardTitle>For Recruiters</CardTitle>
              <CardDescription>
                Post positions, manage applications, and find the perfect academic talent for your institution.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <BarChart3 className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <CardTitle>Analytics & Insights</CardTitle>
              <CardDescription>
                Track hiring metrics, analyze application trends, and make data-driven recruitment decisions.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <GraduationCap className="h-6 w-6" />
            <span className="text-xl font-bold">AcademicHire</span>
          </div>
          <p className="text-gray-400">Connecting academic talent with opportunities worldwide.</p>
        </div>
      </footer>
    </div>
  )
}
