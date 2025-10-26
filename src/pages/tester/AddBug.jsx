import React, { useState, useEffect } from "react";
import axiosInstance from "../../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AddBug() {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axiosInstance.get("/projects");
        setProjects(res.data);
        if (res.data.length > 0) setSelectedProject(res.data[0].projectId);
      } catch (err) {
        setError("Failed to load projects.");
      } finally {
        setLoadingProjects(false);
      }
    };
    fetchProjects();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("You must be logged in to report a bug.");
      return;
    }

    try {
      await axiosInstance.post("/api/bugs", {
        title,
        description,
        priority,
        projectId: selectedProject,
        reporterUsername: user.username,
      });
      navigate("/tester/bugs");
    } catch (err) {
      console.error(err);
      alert("Failed to submit bug report.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      <div className="max-w-4xl mx-auto p-8">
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
              Report a Bug
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xl max-w-2xl mx-auto">
            Help us improve the system by reporting issues
          </p>
        </div>

        {/* Form */}
        <div className="relative bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Bug Title */}
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                🏷️ Bug Title
              </label>
              <input
                type="text"
                placeholder="Enter a clear and concise title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-4 border border-slate-300 dark:border-slate-600 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all shadow-lg"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                📝 Description
              </label>
              <textarea
                placeholder="Explain the issue & how to reproduce it"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="5"
                className="w-full px-4 py-4 border border-slate-300 dark:border-slate-600 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all shadow-lg resize-none"
                required
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Priority */}
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                  ⚠️ Priority Level
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-4 py-4 border border-slate-300 dark:border-slate-600 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all shadow-lg"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              {/* Project Selection */}
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-3">
                  📁 Associated Project
                </label>

                {loadingProjects ? (
                  <div className="flex items-center gap-2 p-4 bg-slate-100 dark:bg-slate-700/50 rounded-2xl">
                    <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Loading projects...</p>
                  </div>
                ) : error ? (
                  <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 p-3 rounded-2xl">{error}</p>
                ) : (
                  <select
                    value={selectedProject}
                    onChange={(e) => setSelectedProject(e.target.value)}
                    className="w-full px-4 py-4 border border-slate-300 dark:border-slate-600 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all shadow-lg"
                    required
                  >
                    {projects.map((project) => (
                      <option key={project.projectId} value={project.projectId}>
                        {project.projectName}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="pt-6 flex justify-end gap-4">
              <button
                type="button"
                onClick={() => navigate("/tester/dashboard")}
                className="px-8 py-4 rounded-2xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-all font-semibold shadow-lg"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                🚀 Submit Bug Report
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
