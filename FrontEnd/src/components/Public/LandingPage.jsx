import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = location ? `${search} ${location}`.trim() : search;
    // Redirecting to PUBLIC jobs page
    navigate(`/jobs?q=${encodeURIComponent(query)}`);
  };

  const handleChipClick = (chipName) => {
    navigate(`/jobs?q=${encodeURIComponent(chipName)}`);
  };

  return (
    <div className="w-full">
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 py-20 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Find your dream job <br /> <span className="text-blue-300">without the struggle</span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl font-medium">
            Join 5 lakh+ professionals using our AI-powered ATS to find the perfect fit.
          </p>

          <form onSubmit={handleSearch} className="bg-white p-3 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto">
            <input type="text" placeholder="Skills, Designations, Companies" value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 w-full px-4 py-3 rounded-xl border border-gray-100 focus:outline-none" />
            <div className="w-[1px] bg-gray-200 hidden md:block"></div>
            <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full md:w-40 px-4 py-3 rounded-xl border border-gray-100 focus:outline-none" />
            <button type="submit" className="bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition w-full md:w-auto cursor-pointer">Search</button>
          </form>

          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {["Remote", "MNC", "Fresher", "Engineering", "Startup"].map((chip) => (
              <span key={chip} onClick={() => handleChipClick(chip)} className="px-4 py-1.5 bg-blue-500/30 text-white text-xs font-medium rounded-full cursor-pointer hover:bg-blue-500/50 transition-all">
                {chip}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 text-center max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-800">Top companies hiring now</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-10 opacity-60">
          <span className="text-2xl font-black">Google</span> 
          <span className="text-2xl font-black">Microsoft</span> 
          <span className="text-2xl font-black">Amazon</span>
          <span className="text-2xl font-black">Meta</span>
          <span className="text-2xl font-black">Netflix</span>
        </div>
      </section>
    </div>
  );
}