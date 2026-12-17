import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { ArrowLeft, MapPin, Clock, User, Send, Trash2 } from "lucide-react"
import api from "../lib/api"
import { useAuth } from "../context/AuthContext"
import type { Report, Comment } from "../types"
import StatusBadge from "../components/StatusBadge"
import PriorityBadge from "../components/PriorityBadge"
import toast from "react-hot-toast"

export default function ReportDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [report, setReport] = useState<Report | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState("")
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    Promise.all([api.get(`/reports/${id}`), api.get(`/comments/${id}`)]).then(([repRes, comRes]) => {
      setReport(repRes.data)
      setComments(comRes.data)
      setLoading(false)
    })
  }, [id])

  async function handleComment(e: React.FormEvent) {
    e.preventDefault()
    if (!newComment.trim()) return
    if (newComment.length > 1000) {
      toast.error("Comment must be under 1000 characters")
      return
    }
    setSubmitting(true)
    try {
      const res = await api.post(`/comments/${id}`, { text: newComment })
      setComments([...comments, res.data])
      setNewComment("")
      toast.success("Comment added")
    } catch {
      toast.error("Failed to add comment")
    } finally {
      setSubmitting(false)
    }
  }

  async function handleStatusChange(status: string) {
    try {
      const res = await api.patch(`/reports/${id}`, { status })
      setReport(res.data)
      toast.success(`Status updated to ${status}`)
    } catch {
      toast.error("Failed to update status")
    }
  }

  async function handleDeleteComment(commentId: string) {
    try {
      await api.delete(`/comments/${id}/${commentId}`)
      setComments(comments.filter((c) => c._id !== commentId))
      toast.success("Comment deleted")
    } catch {
      toast.error("Failed to delete comment")
    }
  }

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this report?")) return
    try {
      await api.delete(`/reports/${id}`)
      toast.success("Report deleted")
      navigate("/reports")
    } catch {
      toast.error("Failed to delete report")
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    )
  }

  if (!report) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg m-0">Report not found</p>
        <button
          onClick={() => navigate("/reports")}
          className="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm cursor-pointer border-0 hover:bg-primary-700"
        >
          Back to reports
        </button>
      </div>
    )
  }

  const isOwner = user?.id === report.reporter._id
  const isStaff = user?.role === "admin" || user?.role === "maintenance"

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <button
        onClick={() => navigate("/reports")}
        className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-700 text-sm mb-6 cursor-pointer border-0 bg-transparent p-0"
      >
        <ArrowLeft className="w-4 h-4" /> All reports
      </button>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <StatusBadge status={report.status} />
              <PriorityBadge priority={report.priority} />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 m-0">{report.title}</h1>
          </div>

          <div className="flex gap-2">
            {isStaff && (
              <select
                value={report.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
              </select>
            )}
            {(isOwner || user?.role === "admin") && (
              <button
                onClick={handleDelete}
                className="p-2 text-gray-400 hover:text-red-500 border border-gray-300 rounded-lg hover:border-red-300 cursor-pointer bg-transparent"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <p className="text-gray-600 leading-relaxed mb-6 m-0 whitespace-pre-wrap">{report.description}</p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-xl">
          <div>
            <p className="text-xs text-gray-400 mb-1 m-0">Location</p>
            <p className="text-sm text-gray-700 font-medium flex items-center gap-1 m-0">
              <MapPin className="w-3.5 h-3.5" />
              {report.building.name}
            </p>
            {report.room && <p className="text-xs text-gray-500 mt-0.5 m-0">{report.room}</p>}
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1 m-0">Category</p>
            <p className="text-sm text-gray-700 font-medium capitalize m-0">{report.category.name}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1 m-0">Reported by</p>
            <p className="text-sm text-gray-700 font-medium flex items-center gap-1 m-0">
              <User className="w-3.5 h-3.5" />
              {report.reporter.name}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1 m-0">Reported</p>
            <p className="text-sm text-gray-700 font-medium flex items-center gap-1 m-0">
              <Clock className="w-3.5 h-3.5" />
              {new Date(report.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
            </p>
          </div>
        </div>

        {report.assignedTo && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm text-blue-700 m-0">
              Assigned to <span className="font-medium">{report.assignedTo.name}</span>
            </p>
          </div>
        )}

        {report.resolvedAt && (
          <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-100">
            <p className="text-sm text-green-700 m-0">
              Resolved on {new Date(report.resolvedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
            </p>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 m-0">
          Comments ({comments.length})
        </h2>

        {comments.length === 0 ? (
          <p className="text-gray-400 text-sm py-6 text-center m-0">No comments yet</p>
        ) : (
          <div className="space-y-4 mb-6">
            {comments.map((comment) => (
              <div key={comment._id} className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs font-medium shrink-0">
                  {comment.author.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-gray-900">{comment.author.name}</span>
                    <span className="text-xs text-gray-400 capitalize">{comment.author.role}</span>
                    <span className="text-xs text-gray-400">
                      {new Date(comment.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 m-0">{comment.text}</p>
                </div>
                {(user?.id === comment.author._id || user?.role === "admin") && (
                  <button
                    onClick={() => handleDeleteComment(comment._id)}
                    className="p-1 text-gray-300 hover:text-red-500 bg-transparent border-0 cursor-pointer shrink-0"
                    title="Delete comment"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleComment} className="flex gap-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              maxLength={1000}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            />
            {newComment.length > 0 && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                {newComment.length}/1000
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={submitting || !newComment.trim()}
            className="px-4 py-2.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50 cursor-pointer border-0 flex items-center gap-1 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  )
}
