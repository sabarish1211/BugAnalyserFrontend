import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { FaUsers, FaProjectDiagram, FaUsersCog, FaBug, FaChartLine } from "react-icons/fa";

export default function AdminDashboard() {
  const cards = useMemo(() => [
    {
      title: "Manage Users",
      description: "Add, edit, or remove system users and their roles.",
      icon: <FaUsers size={36} />,
      gradient: "from-blue-500/20 to-blue-100/10 dark:from-blue-800/20 dark:to-blue-900/10",
      color: "text-blue-600 dark:text-blue-400",
      link: "/admin/users",
    },
    {
      title: "Manage Projects",
      description: "Create and manage project details and settings.",
      icon: <FaProjectDiagram size={36} />,
      gradient: "from-green-500/20 to-green-100/10 dark:from-green-800/20 dark:to-green-900/10",
      color: "text-green-600 dark:text-green-400",
      link: "/admin/projects",
    },
    {
      title: "Manage Teams",
      description: "Organize team structures and members.",
      icon: <FaUsersCog size={36} />,
      gradient: "from-yellow-400/20 to-yellow-100/10 dark:from-yellow-700/20 dark:to-yellow-800/10",
      color: "text-yellow-600 dark:text-yellow-400",
      link: "/admin/teams",
    },
    {
      title: "Analytics",
      description: "View system-wide analytics and insights.",
      icon: <FaChartLine size={36} />,
      gradient: "from-purple-500/20 to-purple-100/10 dark:from-purple-800/20 dark:to-purple-900/10",
      color: "text-purple-600 dark:text-purple-400",
      link: "/admin/analytics",
    },
  ], []);

  return (
    <div className="min-h-screen flex bg-gray-50 pt-20 dark:bg-gray-900 transition-colors duration-500 relative overflow-hidden">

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
            {cards.map((card, index) => (
              <Link
                key={index}
                to={card.link}
                className="group flex items-center p-4 rounded-xl text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-indigo-600/20 hover:to-purple-600/20 border border-transparent hover:border-indigo-500/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-slate-800/50 group-hover:bg-gradient-to-br group-hover:from-indigo-500/20 group-hover:to-purple-600/20 flex items-center justify-center mr-4 transition-all duration-300">
                  <div className={`${card.color} group-hover:scale-110 transition-transform`}>{card.icon}</div>
                </div>
                <span className="font-semibold group-hover:translate-x-1 transition-transform">{card.title}</span>
              </Link>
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
      <main className="flex-1 ml-72 p-8 pt-24 relative bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 min-h-screen">
        
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-indigo-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        </div>

        {/* Page Title */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-black bg-gradient-to-r from-slate-800 via-slate-600 to-slate-800 dark:from-white dark:via-slate-200 dark:to-white bg-clip-text text-transparent mb-2">
            Welcome, Admin
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">Manage your system with powerful admin tools</p>
        </motion.div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <Link
                to={card.link}
                className="block relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 shadow-2xl hover:shadow-3xl transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                <div className="relative p-8">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${card.gradient.replace('/20', '').replace('/10', '')} flex items-center justify-center text-white shadow-xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    {card.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{card.title}</h2>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">{card.description}</p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>


      </main>
    </div>
  );
}
