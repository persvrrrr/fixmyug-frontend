import { Link, useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { Wrench, LogOut, Menu, X, LayoutDashboard, PlusCircle } from "lucide-react"
import { useState } from "react"

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  function isActive(path: string) {
    return location.pathname === path || location.pathname.startsWith(path + "/")
  }

  function handleLogout() {
    logout()
    navigate("/login")
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 text-primary-700 font-bold text-xl no-underline">
              <Wrench className="w-6 h-6" />
              <span>FixMyUG</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {user && (
              <>
                <Link
                  to="/reports"
                  className={`px-3 py-2 rounded-lg text-sm font-medium no-underline ${isActive("/reports") ? "text-primary-700 bg-primary-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}
                >
                  Reports
                </Link>
                <Link
                  to="/reports/new"
                  className={`px-3 py-2 rounded-lg text-sm font-medium no-underline flex items-center gap-1 ${isActive("/reports/new") ? "text-primary-700 bg-primary-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}
                >
                  <PlusCircle className="w-4 h-4" />
                  New Report
                </Link>
                {user.role === "admin" && (
                  <Link
                    to="/dashboard"
                    className={`px-3 py-2 rounded-lg text-sm font-medium no-underline flex items-center gap-1 ${isActive("/dashboard") ? "text-primary-700 bg-primary-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>
                )}
              </>
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-medium">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-sm">
                    <p className="font-medium text-gray-900 m-0">{user.name}</p>
                    <p className="text-gray-500 text-xs m-0 capitalize">{user.role}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-gray-50 cursor-pointer border-0 bg-transparent"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 no-underline"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 no-underline"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              className="p-2 text-gray-500 cursor-pointer border-0 bg-transparent"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-3 space-y-2">
            {user ? (
              <>
                <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
                  <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-medium">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm m-0">{user.name}</p>
                    <p className="text-gray-500 text-xs m-0 capitalize">{user.role}</p>
                  </div>
                </div>
                <Link to="/reports" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 no-underline text-sm">Reports</Link>
                <Link to="/reports/new" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 no-underline text-sm">New Report</Link>
                {user.role === "admin" && (
                  <Link to="/dashboard" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 no-underline text-sm">Dashboard</Link>
                )}
                <button onClick={handleLogout} className="w-full text-left px-3 py-2 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer border-0 bg-transparent text-sm">Log out</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="block px-3 py-2 text-gray-600 no-underline text-sm">Log in</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="block px-3 py-2 text-primary-600 no-underline text-sm font-medium">Sign up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
