import { useState } from "react";

export default function ResumeTemplatesRegistry() {
  const [templates, setTemplates] = useState([
    { id: "tpl_1", name: "Modern Minimalist", type: "Creative", isAtsOptimized: false, isActive: true, cover: "🎨" },
    { id: "tpl_2", name: "ATS Standard Core", type: "Classic", isAtsOptimized: true, isActive: true, cover: "📋" },
    { id: "tpl_3", name: "Executive Suite", type: "Corporate", isAtsOptimized: true, isActive: false, cover: "👔" },
    { id: "tpl_4", name: "Tech Grid Horizon", type: "Modern", isAtsOptimized: false, isActive: false, cover: "💻" }
  ]);

  const toggleTemplateStatus = (id) => {
    setTemplates((prev) =>
      prev.map((tpl) => (tpl.id === id ? { ...tpl, isActive: !tpl.isActive } : tpl))
    );
  };

  return (
    <div className="p-6 max-w-6xl mx-auto bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-gray-100">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">📄 Resume Layouts Registry</h1>
        <p className="text-xs text-gray-500 mt-1">
          Manage and configure applicant-facing document formatting templates globally.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((tpl) => (
          <div
            key={tpl.id}
            className={`relative p-5 rounded-xl border transition-all duration-300 ${
              tpl.isActive
                ? "bg-white border-blue-200 shadow-lg shadow-blue-500/5"
                : "bg-gray-50/50 border-gray-200 grayscale-[0.6] opacity-75"
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="text-4xl">{tpl.cover}</div>
              <button
                onClick={() => toggleTemplateStatus(tpl.id)}
                className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider transition-colors ${
                  tpl.isActive ? "bg-blue-100 text-blue-700 hover:bg-blue-200" : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                }`}
              >
                {tpl.isActive ? "Active" : "Disabled"}
              </button>
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 leading-tight">{tpl.name}</h3>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md font-medium">
                {tpl.type}
              </span>
              {tpl.isAtsOptimized && (
                <span className="text-[10px] bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-md font-medium flex items-center gap-1">
                  <span>🤖</span> ATS Ready
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}