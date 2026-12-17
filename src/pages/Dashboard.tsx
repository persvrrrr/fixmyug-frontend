import { useState, useEffect } from "react"
import { AlertTriangle, CheckCircle, Clock, FileText } from "lucide-react"
import api from "../lib/api"
import type { Report, ReportStats } from "../types"
import ReportCard from "../components/ReportCard"

export default function Dashboard() {
  const [stats, setStats] = useState<ReportStats>({ total: 0, pending: 0, inProgress: 0, resolved: 0 })
  const [recent, setRecent] = useState<Report[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get("/reports/stats/overview"),
      api.get("/reports", { params: { limit: 6 } }),
    ]).then(([statsRes, reportsRes]) => {
      setStats(statsRes.data)
      setRecent(reportsRes.data.reports)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    )
  }

  const cards = [
    { label: "Total Reports", value: stats.total, icon: FileText, color: "text-gray-700", bg: "bg-gray-50", pct: 100 },
    { label: "Pending", value: stats.pending, icon: AlertTriangle, color: "text-amber-700", bg: "bg-amber-50", pct: stats.total ? Math.round((stats.pending / stats.total) * 100) : 0 },
    { label: "In Progress", value: stats.inProgress, icon: Clock, color: "text-blue-700", bg: "bg-blue-50", pct: stats.total ? Math.round((stats.inProgress / stats.total) * 100) : 0 },
    { label: "Resolved", value: stats.resolved, icon: CheckCircle, color: "text-green-700", bg: "bg-green-50", pct: stats.total ? Math.round((stats.resolved / stats.total) * 100) : 0 },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 m-0">Admin Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1 m-0">Overview of campus facility reports</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((card) => (
          <div key={card.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">{card.label}</span>
              <div className={`w-8 h-8 rounded-lg ${card.bg} flex items-center justify-center`}>
                <card.icon className={`w-4 h-4 ${card.color}`} />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 m-0">{card.value}</p>
            {card.label !== "Total Reports" && (
              <p className="text-xs text-gray-400 mt-1 m-0">{card.pct}% of total</p>
            )}
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 m-0">Recent Reports</h2>
          <span className="text-xs text-gray-400">Last 6 reports</span>
        </div>
        {recent.length === 0 ? (
          <p className="text-gray-400 text-center py-10 m-0">No reports yet</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((report) => (
              <ReportCard key={report._id} report={report} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

