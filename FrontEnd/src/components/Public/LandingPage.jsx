import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function LandingPage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Search Submit Handler
  const handleSearch = (e) => {
    e.preventDefault();
    const query = location ? `${search} ${location}`.trim() : search;
    navigate(`/jobs?q=${encodeURIComponent(query)}`);
  };

  const handleChipClick = (chipName) => {
    navigate(`/jobs?q=${encodeURIComponent(chipName)}`);
  };

  // Fetch Latest Jobs for "Featured" Section
  useEffect(() => {
    const fetchLatestJobs = async () => {
      try {
        // limit=4 lagaya hai taaki landing page par bahut zyada bheed na ho
        const res = await axios.get("http://localhost:5000/api/jobs?limit=4");
        setFeaturedJobs(res.data.jobs || []);
      } catch (err) {
        console.error("Failed to load featured jobs", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLatestJobs();
  }, []);

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* 🌟 HERO SECTION (Phase 3) */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 py-24 px-4 relative overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-md">
            Find your dream job <br /> <span className="text-blue-300">without the struggle</span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Join 5 lakh+ professionals using our AI-powered ATS to find the perfect fit.
          </p>

          {/* 🔍 Master Search Bar */}
          <form
            onSubmit={handleSearch}
            className="bg-white p-3 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto items-center"
          >
            <input
              type="text"
              placeholder="Skills, Designations, Companies"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 w-full px-4 py-3 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all text-slate-800"
            />
            <div className="w-full h-[1px] md:h-8 md:w-[1px] bg-gray-200"></div>
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full md:w-48 px-4 py-3 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all text-slate-800"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white font-bold px-10 py-3.5 rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-600/30 w-full md:w-auto cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* 🏷️ Quick Chips */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {["Remote", "MNC", "Fresher", "Engineering", "Startup", "React", "Node.js"].map((chip) => (
              <span
                key={chip}
                onClick={() => handleChipClick(chip)}
                className="px-4 py-1.5 bg-white/10 text-white border border-white/20 text-xs font-semibold rounded-full cursor-pointer hover:bg-white/20 hover:scale-105 transition-all"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 🏢 TOP COMPANIES SECTION (Phase 5) */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Trusted by top companies globally</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Using text logos for now. You can replace with <img src="..." /> later */}
            <h3 className="text-2xl font-black font-sans tracking-tighter">Google</h3>
            <h3 className="text-2xl font-black font-serif">Microsoft</h3>
            <h3 className="text-2xl font-black font-mono italic">Amazon</h3>
            <h3 className="text-2xl font-bold tracking-widest">META</h3>
            <h3 className="text-2xl font-extrabold text-red-600 tracking-tighter">NETFLIX</h3>
          </div>
        </div>
      </section>

      {/* 💼 FEATURED JOBS SECTION (Phase 6) */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Featured Openings</h2>
            <p className="text-sm text-slate-500 mt-2">Latest opportunities handpicked for you based on AI matching.</p>
          </div>
          <button 
            onClick={() => navigate("/jobs")}
            className="hidden sm:block text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
          >
            View all jobs →
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
             {[1, 2, 3, 4].map((n) => (
                <div key={n} className="bg-white h-48 rounded-3xl border border-gray-100 p-6">
                   <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
                   <div className="h-3 bg-gray-100 rounded w-1/4 mb-8"></div>
                   <div className="h-3 bg-gray-100 rounded w-full mb-2"></div>
                   <div className="h-3 bg-gray-100 rounded w-5/6"></div>
                </div>
             ))}
          </div>
        ) : featuredJobs.length === 0 ? (
          <div className="bg-white p-10 rounded-3xl text-center border border-gray-200">
            <h3 className="text-lg font-bold text-gray-700">No recent jobs available</h3>
            <p className="text-gray-500 text-sm mt-1">Check back later or try adjusting your search criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredJobs.map((job) => (
              <div 
                key={job._id} 
                className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-blue-100 transition-all duration-300 group cursor-pointer"
                onClick={() => navigate(`/job-details`, { state: { job } })}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">{job.title}</h3>
                    <p className="text-sm font-semibold text-slate-500 mt-1">{job.recruiterId?.name || "Company Name"}</p>
                  </div>
                  <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                    {job.experienceLevel || "Entry"}
                  </span>
                </div>

                <p className="text-sm text-slate-600 mt-4 line-clamp-2 leading-relaxed h-10">
                  {job.description || "No specific details provided for this role yet. Click to view more."}
                </p>

                <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
                  <div className="flex gap-2 items-center text-xs text-slate-500 font-medium">
                     <span className="bg-slate-100 px-2.5 py-1 rounded-md">📍 {job.location || "Remote"}</span>
                     {job.salary && job.salary !== "Not specified" && (
                       <span className="bg-green-50 text-green-700 px-2.5 py-1 rounded-md">💰 {job.salary}</span>
                     )}
                  </div>
                  
                  <button 
                    onClick={(e) => {
                       e.stopPropagation();
                       const token = localStorage.getItem("token");
                       if (!token) {
                          alert("Please login to apply!");
                          navigate("/login");
                       } else {
                          navigate("/jobs"); // Detailed logic is in JobListings, so redirect there
                       }
                    }}
                    className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    Apply →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="mt-8 text-center sm:hidden">
          <button 
             onClick={() => navigate("/jobs")}
             className="text-sm font-bold bg-blue-50 text-blue-600 px-6 py-2.5 rounded-xl"
          >
             View all jobs
          </button>
        </div>
      </section>

      {/* FOOTER WILL BE HANDLED BY PublicLayout */}
    </div>
  );
}