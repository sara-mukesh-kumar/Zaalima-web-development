import { Link, Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* 🚀 Phase 2: The Public Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo Section */}
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-2">
                <span className="text-2xl">🤖</span>
                <span className="text-xl font-extrabold text-blue-600 tracking-tight">AI-ATS</span>
              </Link>
              
              {/* Navigation Links */}
              <nav className="hidden md:flex space-x-6">
                <Link to="/" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Jobs</Link>
                <Link to="/" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Companies</Link>
                <Link to="/" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Services</Link>
              </nav>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-4">
              <div className="hidden lg:block border-r border-gray-200 pr-4">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mr-2">For Employers</span>
                <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-blue-600">Post a Job</Link>
              </div>
              <Link 
                to="/login" 
                className="text-sm font-bold text-blue-600 bg-white border border-blue-600 px-5 py-2 rounded-full hover:bg-blue-50 transition"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="text-sm font-bold text-white bg-blue-600 px-5 py-2 rounded-full hover:bg-blue-700 transition shadow-md shadow-blue-600/20"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area (Landing Page Will Render Here) */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Basic Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-12 text-center text-sm text-gray-500">
        <p>© 2026 AI-Powered ATS System. All rights reserved.</p>
      </footer>
    </div>
  );
}