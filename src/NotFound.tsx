
import React from 'react'
import { Link } from 'react-router'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#09090f] flex items-center justify-center px-4 overflow-hidden relative">

      {/* Background */}
      <div className="absolute w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full -top-20 -left-20"></div>
      <div className="absolute w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full -bottom-20 -right-20"></div>

      <div className="relative text-center max-w-xl w-full">

        {/* 404 */}
        <h1 className="text-[150px] md:text-[200px] font-black leading-none tracking-tighter bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
          404
        </h1>

        {/* Content */}
        <div className="mt-6 border border-white/10 bg-white/[0.04] backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl">

          <div className="text-5xl mb-6">🚀</div>

          <h2 className="text-3xl font-bold text-white mb-4">
            Oops! Page Not Found
          </h2>

          <p className="text-gray-400 leading-relaxed mb-8">
            Looks like you've traveled to the wrong galaxy.
            The page you're looking for doesn't exist or has been moved.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-purple-500/20"
          >
            <span>←</span>
            Back to Home
          </Link>

          <p className="text-gray-600 text-sm mt-8">
            Error Code: 404 | Page Not Found
          </p>

        </div>

        <p className="text-gray-600 text-xs mt-8 tracking-widest uppercase">
          Lost in space? Let's get you home.
        </p>

      </div>
    </div>
  )
}

export default NotFound
