import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../../api/axios";

export default function Bugs() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBugs = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        
        if (!user || !user.username) {
          setError("User not found. Please log in again.");
          return;
        }

        // Fetch all bugs for tester to view
        const res = await axiosInstance.get('/api/bugs');
        setBugs(res.data || []);
      } catch (err) {
        console.error('Failed to fetch bugs:', err);
        setError('Failed to load bugs. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchBugs();
  }, []);

  const statusColor = (status) => {
    switch (status.toLowerCase()) {
      case "open":
        return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";
      case "in progress":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "closed":
        return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  const priorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      <div className="max-w-7xl mx-auto p-8">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-emerald-400/20 to-teal-600/20 rounded-full blur-3xl animate-pulse"></div>
        </div>

        {/* Header */}
        <div className="relative mb-12 text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-3xl shadow-xl">
              🐛
            </div>
            <h1 className="text-5xl font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              My Bug Reports
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xl">Track and monitor all bug reports in the system</p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading bugs...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-red-200 to-red-300 dark:from-red-700 dark:to-red-800 flex items-center justify-center mx-auto mb-6">
              <span className="text-6xl">⚠️</span>
            </div>
            <p className="text-red-500 dark:text-red-400 text-xl mb-4">{error}</p>
          </div>
        ) : bugs.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center mx-auto mb-6">
              <span className="text-6xl">🔍</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-xl mb-4">No bugs reported yet</p>
            <p className="text-slate-400 dark:text-slate-500">Start by reporting your first bug to help improve the system</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
            {bugs.map((bug, index) => (
              <div
                key={bug.bugId}
                className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white line-clamp-2 flex-1">
                      {bug.title}
                    </h2>
                    <div className="ml-3 text-2xl">
                      {bug.priority === "High" ? "🚨" : bug.priority === "Medium" ? "⚠️" : "🟢"}
                    </div>
                  </div>
                  
                  <p className="text-slate-600 dark:text-slate-300 mb-6 line-clamp-3 leading-relaxed">
                    {bug.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg ${
                        bug.status === "Open" ? "bg-gradient-to-r from-red-500 to-rose-500 text-white" :
                        bug.status === "In Progress" ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white" :
                        "bg-gradient-to-r from-emerald-500 to-green-500 text-white"
                      }`}>
                        <div className="w-2 h-2 rounded-full bg-white/30 mr-2"></div>
                        {bug.status}
                      </span>
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg ${
                        bug.priority === "High" ? "bg-gradient-to-r from-red-500 to-rose-500 text-white" :
                        bug.priority === "Medium" ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white" :
                        "bg-gradient-to-r from-emerald-500 to-green-500 text-white"
                      }`}>
                        {bug.priority}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                        {bug.project?.projectName?.[0] || "?"}
                      </div>
                      <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">
                        {bug.project?.projectName || "No Project"}
                      </span>
                    </div>
                  </div>

                  <Link
                    to={`/tester/viewbug/${bug.bugId}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-600 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    View Details
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Back to Dashboard Button */}
        <div className="text-center">
          <Link
            to="/tester/dashboard"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 text-white rounded-2xl font-bold hover:from-slate-700 hover:to-slate-800 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
