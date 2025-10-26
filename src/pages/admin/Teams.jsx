import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaUsers, FaUser, FaPlus, FaChartLine } from "react-icons/fa";
import axiosInstance from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function AdminTeams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTeamName, setNewTeamName] = useState("");

  const sidebarItems = [
    { title: "Manage Users", icon: <FaUser size={20} />, link: "/admin/users" },
    { title: "Manage Projects", icon: <FaPlus size={20} />, link: "/admin/projects" },
    { title: "Manage Teams", icon: <FaUsers size={20} />, link: "/admin/teams" },
    { title: "Analytics", icon: <FaChartLine size={20} />, link: "/admin/analytics" },
  ];

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const res = await axiosInstance.get("/teams");
        setTeams(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeams();
  }, []);

  const handleAddTeam = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/teams", { teamName: newTeamName });
      setNewTeamName("");
      setShowAddModal(false);
      const res = await axiosInstance.get("/teams");
      setTeams(res.data);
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
            <h1 className="text-4xl font-black bg-gradient-to-r from-slate-800 via-slate-600 to-slate-800 dark:from-white dark:via-slate-200 dark:to-white bg-clip-text text-transparent mb-2 flex items-center gap-3">
              <FaUsers className="text-pink-500" /> Teams
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Organize and manage your teams</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl hover:from-pink-600 hover:to-rose-600 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold"
          >
            Add Team
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.length === 0 && (
            <div className="col-span-full text-center py-16">
              <FaUsers className="mx-auto text-6xl text-slate-300 dark:text-slate-600 mb-4" />
              <p className="text-slate-500 dark:text-slate-400 text-lg">No teams created yet.</p>
            </div>
          )}
          {teams.map((team, index) => (
            <motion.div
              key={team.teamId}
              className="group relative overflow-hidden bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center text-white shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <FaUsers size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">{team.teamName}</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">{team.members?.length || 0} members</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">Team Members</p>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center text-white text-xs font-bold">
                      {team.members?.length || 0}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {team.members && team.members.length > 0 ? (
                      team.members.map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center gap-2 bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-200 dark:border-pink-700/30 px-3 py-2 rounded-xl text-sm font-semibold backdrop-blur-sm"
                        >
                          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center text-white text-xs font-bold">
                            {member.username[0]?.toUpperCase()}
                          </div>
                          <span className="text-slate-700 dark:text-slate-300">{member.username}</span>
                          <span className="text-pink-600 dark:text-pink-400 text-xs">({member.role})</span>
                        </div>
                      ))
                    ) : (
                      <div className="w-full text-center py-8">
                        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700/50 flex items-center justify-center mx-auto mb-3">
                          <FaUsers className="text-slate-400 text-2xl" />
                        </div>
                        <p className="text-slate-400 dark:text-slate-500 italic">No members assigned</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Add Team Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl p-8 w-full max-w-lg shadow-2xl border border-slate-200/50 dark:border-slate-700/50"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent text-center">
              Add New Team
            </h2>
            <form onSubmit={handleAddTeam} className="space-y-6">
              <input
                type="text"
                className="w-full border border-slate-300 dark:border-slate-600 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm dark:text-gray-100 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                placeholder="Team Name"
                value={newTeamName}
                onChange={(e) => setNewTeamName(e.target.value)}
                required
              />
              <div className="flex justify-end gap-4 pt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl hover:from-pink-600 hover:to-rose-600 shadow-lg hover:shadow-xl transition-all font-semibold"
                >
                  Add Team
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
