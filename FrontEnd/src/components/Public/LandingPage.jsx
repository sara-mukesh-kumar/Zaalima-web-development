import { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "./HeroSection";

export default function LandingPage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    // Redirect to job listing with search params
    navigate(`/applicant/joblisting?q=${search}&loc=${location}`);
  };

  return (
    <div className="w-full">
      {/* 🌟 Hero Section */}
      <section className="bg-gradient-to-b from-blue-600 to-blue-700 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Find your dream job now
          </h1>
          <p className="text-blue-100 text-lg">
            5 lakh+ jobs for you to explore
          </p>

          {/* 🔍 Master Search Bar */}
          <form 
            onSubmit={handleSearch}
            className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 items-center"
          >
            <input
              type="text"
              placeholder="Enter skills / designations / companies"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 w-full px-4 py-3 rounded-xl border-none focus:ring-0 focus:outline-none text-gray-700"
            />
            <div className="h-6 w-[1px] bg-gray-300 hidden md:block"></div>
            <input
              type="text"
              placeholder="Enter location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full md:w-48 px-4 py-3 rounded-xl border-none focus:ring-0 focus:outline-none text-gray-700"
            />
            <button 
              type="submit"
              className="w-full md:w-auto bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Search
            </button>
          </form>

          {/* 🏷️ Quick Chips */}
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {["Remote", "MNC", "Fresher", "Engineering", "Startup"].map((chip) => (
              <span key={chip} className="px-4 py-1.5 bg-blue-500/30 text-white text-xs font-medium rounded-full cursor-pointer hover:bg-blue-500/50">
                {chip}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 🚀 Placeholder for Companies/Jobs Section */}
      <section className="py-12 max-w-6xl mx-auto px-4">
        <div className="bg-gray-100 h-64 rounded-3xl flex items-center justify-center border-2 border-dashed border-gray-300">
           <p className="text-gray-400 font-medium">Coming Next: Featured Jobs & Top Companies Carousel</p>
        </div>
      </section>
    </div>
  );
}

