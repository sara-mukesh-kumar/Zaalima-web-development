import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    // Redirect with query params to JobListing page
    navigate(`/applicant/joblisting?q=${search}&loc=${location}`);
  };

  return (
    <section className="bg-gradient-to-r from-blue-700 to-blue-900 py-20 px-4">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
          Find your dream job <br /> <span className="text-blue-300">without the struggle</span>
        </h1>
        <p className="text-blue-100 text-lg md:text-xl font-medium">
          Join 5 lakh+ professionals using our AI-powered ATS to find the perfect fit.
        </p>

        {/* Search Bar */}
        <form 
          onSubmit={handleSearch}
          className="bg-white p-3 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto"
        >
          <input
            type="text"
            placeholder="Skills, Designations, Companies"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 w-full px-4 py-3 rounded-xl border border-gray-100 focus:outline-none"
          />
          <div className="w-[1px] bg-gray-200 hidden md:block"></div>
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full md:w-40 px-4 py-3 rounded-xl border border-gray-100 focus:outline-none"
          />
          <button 
            type="submit"
            className="bg-blue-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-700 transition w-full md:w-auto"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}