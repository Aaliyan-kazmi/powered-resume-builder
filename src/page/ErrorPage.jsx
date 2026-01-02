import React from "react"
import { Link } from "react-router-dom"

export default function ErrorPage() {
  return (
    <div className="min-h-screen errorPage flex items-center justify-center bg-white text-slate-900 px-4">
      <div className="text-center">
        <h1 className="text-[100px] font-extrabold text-sky-500">404</h1>

        <h2 className="text-3xl font-semibold mb-3">Page Not Found</h2>

        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <Link to="/" className="GotoHome">
          Go to Home
        </Link>
      </div>
    </div>
  )
}
