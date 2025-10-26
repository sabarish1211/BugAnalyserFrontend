import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaUser, FaUserPlus, FaTrash, FaEdit, FaPlus, FaProjectDiagram, FaChartLine } from "react-icons/fa";
import axiosInstance from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [newUser, setNewUser] = useState({ username: "", email: "", password: "", role: "developer" });
  const [selectedUser, setSelectedUser] = useState(null);
  const [userProjects, setUserProjects] = useState([]);
  const [assignmentLoading, setAssignmentLoading] = useState(false);

  const sidebarItems = [
    { title: "Manage Users", icon: <FaUser size={20} />, link: "/admin/users" },
    { title: "Manage Projects", icon: <FaUserPlus size={20} />, link: "/admin/projects" },
    { title: "Manage Teams", icon: <FaTrash size={20} />, link: "/admin/teams" },
    { title: "Analytics", icon: <FaChartLine size={20} />, link: "/admin/analytics" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, projectsRes] = await Promise.all([
          axiosInstance.get("/users"),
          axiosInstance.get("/projects")
        ]);
        setUsers(usersRes.data || []);
        setProjects(projectsRes.data || []);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSaveUser = async (e) => {
    e.preventDefault();
    try {
      if (selectedUser) {
        await axiosInstance.put(`/users/${selectedUser.userId}`, newUser);
      } else {
        await axiosInstance.post("/users", newUser);
      }
      setNewUser({ username: "", email: "", password: "", role: "developer" });
      setSelectedUser(null);
      setShowModal(false);
      const res = await axiosInstance.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setNewUser({
      username: user.username,
      email: user.email,
      role: user.role,
      password: ""
    });
    setShowModal(true);
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axiosInstance.delete(`/users/${userId}`);
      const res = await axiosInstance.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAssignProjects = async (user) => {
    setSelectedUser(user);
    try {
      const res = await axiosInstance.get(`/api/assignments/user/${user.userId}/projects`);
      setUserProjects(res.data || []);
    } catch (err) {
      console.error('Failed to fetch user projects:', err);
      setUserProjects([]);
    }
    setShowProjectModal(true);
  };

  const handleProjectAssignment = async (projectId, isAssigned) => {
    setAssignmentLoading(true);
    try {
      const payload = { userId: selectedUser.userId, projectId };
      
      if (isAssigned) {
        await axiosInstance.post('/api/assignments/assign', payload);
      } else {
        await axiosInstance.delete('/api/assignments/remove', { data: payload });
      }
      
      const res = await axiosInstance.get(`/api/assignments/user/${selectedUser.userId}/projects`);
      setUserProjects(res.data || []);
    } catch (err) {
      console.error('Failed to update project assignment:', err);
    } finally {
      setAssignmentLoading(false);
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
            <h1 className="text-4xl font-black bg-gradient-to-r from-slate-800 via-slate-600 to-slate-800 dark:from-white dark:via-slate-200 dark:to-white bg-clip-text text-transparent mb-2">Users</h1>
            <p className="text-slate-600 dark:text-slate-400">Manage system users and project assignments</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:from-blue-600 hover:to-cyan-600 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 font-semibold"
          >
            <FaPlus /> Add User
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {users.map((user, index) => (
            <motion.div
              key={user.userId}
              className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                        {user.username[0]?.toUpperCase()}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-white">{user.username}</h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">ID: {user.userId}</p>
                      </div>
                    </div>
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">{user.email}</p>
                      </div>
                    </div>
                    <span className={`inline-flex items-center px-4 py-2 rounded-full text-xs font-bold shadow-lg ${
                      user.role === "admin" ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white" :
                      user.role === "manager" ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white" :
                      user.role === "tester" ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" :
                      "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                    }`}>
                      <div className="w-2 h-2 rounded-full bg-white/30 mr-2"></div>
                      {user.role?.charAt(0).toUpperCase() + user.role?.slice(1)}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => handleEditUser(user)} 
                      className="p-3 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 rounded-2xl text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:rotate-3"
                    >
                      <FaEdit size={14} />
                    </button>
                    <button 
                      onClick={() => handleDeleteUser(user.userId)} 
                      className="p-3 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 rounded-2xl text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:rotate-3"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-200/30 dark:border-slate-700/30">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">Projects</p>
                    <button 
                      onClick={() => handleAssignProjects(user)}
                      className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 rounded-xl text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
                    >
                      <FaProjectDiagram size={12} />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                      {user.team?.teamName ? user.team.teamName[0] : "?"}
                    </div>
                    <span className="text-slate-700 dark:text-slate-300 font-semibold">
                      {user.team?.teamName || "Unassigned"}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* User Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl p-8 w-full max-w-lg shadow-2xl border border-slate-200/50 dark:border-slate-700/50"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent text-center">
              {selectedUser ? "Edit User" : "Add New User"}
            </h2>
            <form onSubmit={handleSaveUser} className="space-y-6">
              <input
                type="text"
                className="w-full border border-slate-300 dark:border-slate-600 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Username"
                value={newUser.username}
                onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                required
              />
              <input
                type="email"
                className="w-full border border-slate-300 dark:border-slate-600 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Email"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                required
              />
              {!selectedUser && (
                <input
                  type="password"
                  className="w-full border border-slate-300 dark:border-slate-600 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  required
                />
              )}
              <select
                className="w-full border border-slate-300 dark:border-slate-600 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                value={newUser.role}
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
              >
                <option value="developer">Developer</option>
                <option value="tester">Tester</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </select>
              <div className="flex justify-end gap-4 pt-6">
                <button 
                  type="button" 
                  onClick={() => { setShowModal(false); setSelectedUser(null); }} 
                  className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all font-semibold"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:from-blue-600 hover:to-cyan-600 shadow-lg hover:shadow-xl transition-all font-semibold"
                >
                  {selectedUser ? "Update User" : "Add User"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Project Assignment Modal */}
      {showProjectModal && selectedUser && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl p-8 w-full max-w-2xl shadow-2xl border border-slate-200/50 dark:border-slate-700/50"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent text-center">
              Assign Projects to {selectedUser.username}
            </h2>
            <div className="max-h-96 overflow-y-auto space-y-4">
              {projects.map((project) => {
                const isAssigned = userProjects.some(up => up.projectId === project.projectId);
                return (
                  <div key={project.projectId} className="flex items-center justify-between p-4 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl border border-slate-200/30 dark:border-slate-700/30">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold">
                        {project.projectName[0]}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 dark:text-white">{project.projectName}</h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">{project.projectCode}</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isAssigned}
                        onChange={(e) => handleProjectAssignment(project.projectId, e.target.checked)}
                        disabled={assignmentLoading}
                        className="sr-only peer"
                      />
                      <div className={`w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 ${assignmentLoading ? 'opacity-50 cursor-not-allowed' : ''}`}></div>
                    </label>
                  </div>
                );
              })}
            </div>
            <div className="flex justify-end gap-4 pt-6 mt-6 border-t border-slate-200/30 dark:border-slate-700/30">
              <button 
                onClick={() => setShowProjectModal(false)} 
                className="px-6 py-3 bg-gradient-to-r from-slate-500 to-slate-600 text-white rounded-xl hover:from-slate-600 hover:to-slate-700 shadow-lg hover:shadow-xl transition-all font-semibold"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}