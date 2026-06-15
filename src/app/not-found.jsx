"use client"
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full space-y-8">
        {/* Animated 404 Number */}
        <div className="relative">
          <h1 className="text-9xl font-black text-indigo-600 animate-bounce tracking-widest select-none">
            404
          </h1>
          <div className="absolute inset-0 bg-indigo-600 opacity-5 blur-2xl rounded-full transform scale-75"></div>
        </div>

        {/* Message */}
        <div className="space-y-3">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Page Not Found
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Oops! The page you are looking for does not exist, has been moved, or is temporarily unavailable.
          </p>
        </div>

        {/* Interactive Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 transform hover:-translate-y-0.5"
          >
            Go Back Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 text-base font-medium rounded-full text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200"
          >
            Previous Page
          </button>
        </div>
      </div>
    </div>
  );
}