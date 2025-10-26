import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaPlus, FaEdit, FaTrash, FaUser, FaUsers, FaChartLine } from "react-icons/fa";
import axiosInstance from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newProject, setNewProject] = useState({ projectName: "", projectCode: "", status: "Active", teamId: "" });
  const [selectedProject, setSelectedProject] = useState(null);

  const sidebarItems = [
    { title: "Manage Users", icon: <FaUser size={20} />, link: "/admin/users" },
    { title: "Manage Projects", icon: <FaPlus size={20} />, link: "/admin/projects" },
    { title: "Manage Teams", icon: <FaUsers size={20} />, link: "/admin/teams" },
    { title: "Analytics", icon: <FaChartLine size={20} />, link: "/admin/analytics" },
  ];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axiosInstance.get("/projects");
        setProjects(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleSaveProject = async (e) => {
    e.preventDefault();
    try {
      if (selectedProject) {
        await axiosInstance.put(`/projects/${selectedProject.projectId}`, newProject);
      } else {
        await axiosInstance.post("/projects", newProject);
      }
      setNewProject({ projectName: "", projectCode: "", status: "Active", teamId: "" });
      setSelectedProject(null);
      setShowModal(false);
      const res = await axiosInstance.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditProject = (project) => {
    setSelectedProject(project);
    setNewProject({
      projectName: project.projectName,
      projectCode: project.projectCode,
      status: project.status,
      teamId: project.teamId,
    });
    setShowModal(true);
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await axiosInstance.delete(`/projects/${projectId}`);
      const res = await axiosInstance.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      {/* Sidebar */}
      <aside className="w-72 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700/50 fixed h-full flex flex-col shadow-2xl">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Admin Panel</h1>
          </div>
          <nav className="space-y-2">
            {sidebarItems.map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="group flex items-center p-4 rounded-xl text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-indigo-600/20 hover:to-purple-600/20 border border-transparent hover:border-indigo-500/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-slate-800/50 group-hover:bg-gradient-to-br group-hover:from-indigo-500/20 group-hover:to-purple-600/20 flex items-center justify-center mr-4 transition-all duration-300">
                  <div className="text-indigo-400 group-hover:scale-110 transition-transform">{item.icon}</div>
                </div>
                <span className="font-semibold group-hover:translate-x-1 transition-transform">{item.title}</span>
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-8 border-t border-slate-700/50">
          <div className="text-slate-400 text-sm text-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent mb-4"></div>
            &copy; 2025 BugAnalyser
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-slate-800 via-slate-600 to-slate-800 dark:from-white dark:via-slate-200 dark:to-white bg-clip-text text-transparent mb-2">Projects</h1>
            <p className="text-slate-600 dark:text-slate-400">Manage and organize your projects</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 font-semibold"
          >
            <FaPlus /> Add Project
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.projectId}
              className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 animate-pulse"></div>
                      <h2 className="text-xl font-bold text-slate-800 dark:text-white">{project.projectName}</h2>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-mono bg-slate-100/80 dark:bg-slate-700/30 px-3 py-1.5 rounded-lg mb-4 inline-block border border-slate-200 dark:border-slate-600">{project.projectCode}</p>
                    <span className={`inline-flex items-center px-4 py-2 rounded-full text-xs font-bold shadow-lg ${
                      project.status === "Active" ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white" :
                      project.status === "Completed" ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white" :
                      "bg-gradient-to-r from-yellow-500 to-orange-500 text-white"
                    }`}>
                      <div className="w-2 h-2 rounded-full bg-white/30 mr-2"></div>
                      {project.status}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => handleEditProject(project)} 
                      className="p-3 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 rounded-2xl text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:rotate-3"
                    >
                      <FaEdit size={14} />
                    </button>
                    <button 
                      onClick={() => handleDeleteProject(project.projectId)} 
                      className="p-3 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 rounded-2xl text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:rotate-3"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-200/30 dark:border-slate-700/30">
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-3">Assigned Team</p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                      {project.teamName ? project.teamName[0] : "?"}
                    </div>
                    <span className="text-slate-700 dark:text-slate-300 font-semibold">
                      {project.teamName || "Unassigned"}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Project Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl p-8 w-full max-w-lg shadow-2xl border border-slate-200/50 dark:border-slate-700/50"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent text-center">
              {selectedProject ? "Edit Project" : "Add New Project"}
            </h2>
            <form onSubmit={handleSaveProject} className="space-y-6">
              <input 
                type="text" 
                className="w-full border border-slate-300 dark:border-slate-600 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" 
                placeholder="Project Name" 
                value={newProject.projectName} 
                onChange={(e) => setNewProject({ ...newProject, projectName: e.target.value })} 
                required 
              />
              <input 
                type="text" 
                className="w-full border border-slate-300 dark:border-slate-600 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" 
                placeholder="Project Code" 
                value={newProject.projectCode} 
                onChange={(e) => setNewProject({ ...newProject, projectCode: e.target.value })} 
                required 
              />
              <input 
                type="text" 
                className="w-full border border-slate-300 dark:border-slate-600 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" 
                placeholder="Team ID" 
                value={newProject.teamId} 
                onChange={(e) => setNewProject({ ...newProject, teamId: e.target.value })} 
              />
              <select 
                className="w-full border border-slate-300 dark:border-slate-600 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" 
                value={newProject.status} 
                onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="On Hold">On Hold</option>
                <option value="Completed">Completed</option>
              </select>
              <div className="flex justify-end gap-4 pt-6">
                <button 
                  type="button" 
                  onClick={() => { setShowModal(false); setSelectedProject(null); }} 
                  className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all font-semibold"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all font-semibold"
                >
                  {selectedProject ? "Update Project" : "Add Project"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
