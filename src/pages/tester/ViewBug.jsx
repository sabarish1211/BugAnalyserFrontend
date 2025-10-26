import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axiosInstance from "../../api/axios";

export default function ViewBug() {
  const { id } = useParams();
  const [bug, setBug] = useState(null);

  useEffect(() => {
    const fetchBug = async () => {
      try {
        const res = await axiosInstance.get(`/api/bugs/${id}`);
        setBug(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBug();
  }, [id]);

  if (!bug)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <p className="text-gray-500 dark:text-gray-300 text-lg animate-pulse">
          Loading bug details...
        </p>
      </div>
    );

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
      <div className="max-w-4xl mx-auto p-8">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-emerald-400/20 to-teal-600/20 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-10 shadow-2xl">
          
          {/* Header */}
          <div className="flex items-start gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-3xl shadow-xl">
              🐛
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-black text-slate-800 dark:text-white mb-2">
                {bug.title}
              </h1>
              <p className="text-slate-600 dark:text-slate-400">Bug Report Details</p>
            </div>
          </div>

          {/* Status Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50">
              <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-2">Status</p>
              <span className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold shadow-lg ${
                bug.status === "Open" ? "bg-gradient-to-r from-red-500 to-rose-500 text-white" :
                bug.status === "In Progress" ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white" :
                "bg-gradient-to-r from-emerald-500 to-green-500 text-white"
              }`}>
                <div className="w-2 h-2 rounded-full bg-white/30 mr-2"></div>
                {bug.status}
              </span>
            </div>
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50">
              <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-2">Priority</p>
              <span className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold shadow-lg ${
                bug.priority === "High" ? "bg-gradient-to-r from-red-500 to-rose-500 text-white" :
                bug.priority === "Medium" ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white" :
                "bg-gradient-to-r from-emerald-500 to-green-500 text-white"
              }`}>
                {bug.priority === "High" ? "🚨" : bug.priority === "Medium" ? "⚠️" : "🟢"}
                <span className="ml-2">{bug.priority}</span>
              </span>
            </div>
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-200/50 dark:border-slate-700/50">
              <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold mb-2">Project</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                  {bug.project?.projectName?.[0] || "?"}
                </div>
                <span className="text-slate-700 dark:text-slate-300 font-semibold">
                  {bug.project?.projectName || "No Project"}
                </span>
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="space-y-8">
            {/* Description */}
            <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                📝 Description
              </h2>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{bug.description}</p>
            </div>

            {/* Steps to Reproduce */}
            {bug.stepsToReproduce && (
              <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                  🔄 Steps to Reproduce
                </h2>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{bug.stepsToReproduce}</p>
              </div>
            )}

            {/* Assigned Developer */}
            {bug.assignedTo && (
              <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                  👨‍💻 Assigned Developer
                </h2>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                    {bug.assignedTo.username[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="text-slate-800 dark:text-white font-semibold">{bug.assignedTo.username}</p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Developer</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Back Button */}
          <div className="mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-700/50">
            <Link
              to="/tester/bugs"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-slate-600 to-slate-700 dark:from-slate-700 dark:to-slate-800 text-white rounded-2xl font-bold hover:from-slate-700 hover:to-slate-800 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Bug Reports
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
