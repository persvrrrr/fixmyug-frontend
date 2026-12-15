import { Link } from "react-router-dom"
import { MapPin, Clock, User } from "lucide-react"
import type { Report } from "../types"
import StatusBadge from "./StatusBadge"
import PriorityBadge from "./PriorityBadge"

function timeAgo(date: string): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000)
  if (seconds < 60) return "just now"
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  return new Date(date).toLocaleDateString()
}

export default function ReportCard({ report }: { report: Report }) {
  return (
    <Link
      to={`/reports/${report._id}`}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:border-primary-300 hover:shadow-sm transition-all no-underline group"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-gray-900 font-semibold text-base group-hover:text-primary-700 transition-colors m-0 leading-snug">
          {report.title}
        </h3>
        <StatusBadge status={report.status} />
      </div>

      <p className="text-gray-500 text-sm line-clamp-2 mb-4 m-0">{report.description}</p>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5" />
          {report.building.name}{report.room ? `, ${report.room}` : ""}
        </span>
        <span className="flex items-center gap-1 capitalize">
          {report.category.name}
        </span>
        <PriorityBadge priority={report.priority} />
        <span className="flex items-center gap-1 ml-auto">
          <User className="w-3.5 h-3.5" />
          {report.reporter.name}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          {timeAgo(report.createdAt)}
        </span>
      </div>
    </Link>
  )
}
