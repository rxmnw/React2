
import React from 'react'
import { Link } from 'react-router'

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white px-4">
      <div className="text-center">

        <h1 className="text-[150px] font-extrabold text-blue-500 leading-none">
          404
        </h1>

        <h2 className="text-3xl font-bold mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-400 mt-3 text-lg">
          Oops! The page you are looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold transition duration-300"
        >
          Back to Home
        </Link>

      </div>
    </div>
  )
}

export default NotFound
