import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { Wrench, ArrowRight, MapPin, Bell, CheckCircle } from "lucide-react"

export default function Home() {
  const { user } = useAuth()

  const features = [
    {
      icon: MapPin,
      title: "Pin the Location",
      desc: "Select the exact building and room on campus so maintenance knows where to go.",
    },
    {
      icon: Bell,
      title: "Track Progress",
      desc: "Follow your report from submission to resolution. Know when it gets assigned and fixed.",
    },
    {
      icon: CheckCircle,
      title: "Get It Resolved",
      desc: "Maintenance staff pick up reports, update status, and close them when the job is done.",
    },
  ]

  return (
    <div>
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 text-primary-600 mb-6">
              <Wrench className="w-10 h-10" />
              <span className="text-3xl font-bold">FixMyUG</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 leading-tight mb-4 m-0">
              Report broken facilities on campus
            </h1>
            <p className="text-lg text-gray-500 mb-8 m-0">
              Damaged chairs, faulty lights, clogged sinks? Report it and track the fix. Built by students, for students at the University of Ghana.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {user ? (
                <>
                  <Link
                    to="/reports/new"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 no-underline transition-colors"
                  >
                    Report an Issue
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/reports"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-700 rounded-xl font-medium border border-gray-300 hover:bg-gray-50 no-underline transition-colors"
                  >
                    Browse Reports
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 no-underline transition-colors"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-700 rounded-xl font-medium border border-gray-300 hover:bg-gray-50 no-underline transition-colors"
                  >
                    Log In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-12 m-0">How it works</h2>
        <div className="grid sm:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="text-center">
              <div className="relative w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mx-auto mb-4">
                <f.icon className="w-6 h-6" />
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 m-0">{f.title}</h3>
              <p className="text-gray-500 text-sm m-0">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-xs text-gray-400 m-0">
            &copy; {new Date().getFullYear()} FixMyUG - DCIT323 Semester Project - Group G51 Prime Dev - University of Ghana
          </p>
        </div>
      </footer>
    </div>
  )
}

