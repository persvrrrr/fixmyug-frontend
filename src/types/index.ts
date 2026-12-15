export interface User {
  id: string
  name: string
  email: string
  role: "student" | "admin" | "maintenance"
  studentId?: string
  avatar?: string
}

export interface Category {
  _id: string
  name: string
  description: string
  icon: string
}

export interface Building {
  _id: string
  name: string
  code: string
  campus: string
  floors: number
}

export interface Report {
  _id: string
  title: string
  description: string
  category: Category
  building: Building
  room: string
  images: string[]
  status: "pending" | "in-progress" | "resolved" | "rejected"
  priority: "low" | "medium" | "high" | "critical"
  reporter: { _id: string; name: string; email: string; studentId?: string }
  assignedTo: { _id: string; name: string } | null
  resolvedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface Comment {
  _id: string
  text: string
  author: { _id: string; name: string; role: string; avatar?: string }
  report: string
  createdAt: string
}

export interface ReportStats {
  total: number
  pending: number
  inProgress: number
  resolved: number
}
