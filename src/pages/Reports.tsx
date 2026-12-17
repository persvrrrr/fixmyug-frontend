import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { PlusCircle, Search, Filter } from "lucide-react"
import api from "../lib/api"
import type { Report, Category, Building } from "../types"
import ReportCard from "../components/ReportCard"

export default function Reports() {
  const [reports, setReports] = useState<Report[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [buildings, setBuildings] = useState<Building[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("")
  const [buildingFilter, setBuildingFilter] = useState("")
  const [priorityFilter, setPriorityFilter] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    Promise.all([
      api.get("/categories"),
      api.get("/buildings"),
    ]).then(([catRes, buildRes]) => {
      setCategories(catRes.data)
      setBuildings(buildRes.data)
    })
  }, [])

  useEffect(() => {
    setLoading(true)
    const params: Record<string, string | number> = { page, limit: 12 }
    if (statusFilter) params.status = statusFilter
    if (categoryFilter) params.category = categoryFilter
    if (buildingFilter) params.building = buildingFilter
    if (priorityFilter) params.priority = priorityFilter

    api.get("/reports", { params }).then((res) => {
      setReports(res.data.reports)
      setTotalPages(res.data.pages)
      setLoading(false)
    })
  }, [page, statusFilter, categoryFilter, buildingFilter, priorityFilter])

  const filtered = search
    ? reports.filter(
        (r) =>
          r.title.toLowerCase().includes(search.toLowerCase()) ||
          r.description.toLowerCase().includes(search.toLowerCase())
      )
    : reports

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 m-0">Facility Reports</h1>
          <p className="text-gray-500 text-sm mt-1 m-0">Browse and track reported issues across campus</p>
        </div>
        <Link
          to="/reports/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white rounded-lg font-medium text-sm hover:bg-primary-700 no-underline transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          New Report
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search reports..."
            aria-label="Search reports by title or description"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none box-border"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 border rounded-lg text-sm font-medium cursor-pointer transition-colors ${
            showFilters ? "border-primary-300 bg-primary-50 text-primary-700" : "border-gray-300 bg-white text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {showFilters && (
        <div className="flex flex-wrap gap-3 mb-6 p-4 bg-white rounded-xl border border-gray-200">
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1) }}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none"
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="rejected">Rejected</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => { setCategoryFilter(e.target.value); setPage(1) }}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>

          <select
            value={buildingFilter}
            onChange={(e) => { setBuildingFilter(e.target.value); setPage(1) }}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none"
          >
            <option value="">All buildings</option>
            {buildings.map((b) => (
              <option key={b._id} value={b._id}>{b.name}</option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => { setPriorityFilter(e.target.value); setPage(1) }}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none"
          >
            <option value="">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>

          {(statusFilter || categoryFilter || buildingFilter || priorityFilter) && (
            <button
              onClick={() => { setStatusFilter(""); setCategoryFilter(""); setBuildingFilter(""); setPriorityFilter(""); setPage(1) }}
              className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700 cursor-pointer border-0 bg-transparent"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          <p className="text-gray-400 text-sm m-0">Loading reports...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg m-0">No reports found</p>
          <p className="text-gray-400 text-sm mt-2 m-0">Be the first to report a facility issue</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((report) => (
              <ReportCard key={report._id} report={report} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setPage(i + 1)}
                  className={`w-10 h-10 rounded-lg text-sm font-medium cursor-pointer border transition-colors ${
                    page === i + 1
                      ? "bg-primary-600 text-white border-primary-600"
                      : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
