import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <h1 className="text-6xl font-bold text-gray-200 m-0">404</h1>
      <p className="text-lg text-gray-600 mt-4 m-0">Page not found</p>
      <p className="text-sm text-gray-400 mt-2 m-0">The page you are looking for does not exist or has been moved.</p>
      <Link
        to="/"
        className="mt-6 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 no-underline transition-colors"
      >
        Go back home
      </Link>
    </div>
  )
}
