import { useState, useEffect } from "react";
import LoadingSpinner from "../../components/LoadingSpinner";
import { FaSort, FaFilter } from "react-icons/fa";
import axiosInstance from "../../api/axios";

export default function TeamBugs() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: "all",
    priority: "all",
    assignee: "all"
  });
  const [sortConfig, setSortConfig] = useState({
    key: "createdAt",
    direction: "desc"
  });
  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    fetchBugsAndTeam();
  }, []);

  const fetchBugsAndTeam = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const username = user?.username || 'manager';

      // Fetch data from available endpoints
      const [bugsRes, usersRes] = await Promise.allSettled([
        axiosInstance.get('/api/bugs'),
        axiosInstance.get("/users")
      ]);

      // Process the data
      const allBugs = bugsRes.status === 'fulfilled' ? bugsRes.value.data : [];
      const allUsers = usersRes.status === 'fulfilled' ? usersRes.value.data : [];

      // Filter team members (developers and testers)
      const teamMembers = allUsers.filter(user => 
        user.role?.toLowerCase() === 'developer' || 
        user.role?.toLowerCase() === 'tester'
      ).map(member => ({
        ...member,
        id: member.id || member.userId // Handle different ID field names
      }));

      // Process bugs data - normalize field names and add missing fields
      const processedBugs = allBugs.map(bug => ({
        ...bug,
        id: bug.bugId || bug.id,
        assigneeId: bug.assignedTo || bug.assigneeId,
        createdAt: bug.createdAt || bug.reportedDate || new Date().toISOString(),
        status: bug.status || 'open',
        priority: bug.priority || 'medium'
      }));

      setBugs(processedBugs);
      setTeamMembers(teamMembers);
      setError(null);
    } catch (err) {
      console.error('Team bugs fetch error:', err);
      setError("Failed to fetch team data. Please try again later.");
      // Set empty data if API fails
      setBugs([]);
      setTeamMembers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction:
        sortConfig.key === key && sortConfig.direction === "asc" ? "desc" : "asc",
    });
  };

  const sortBugs = (bugsToSort) => {
    return [...bugsToSort].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "asc" ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  };

  const filterBugs = (bugsToFilter) => {
    return bugsToFilter.filter(bug => {
      // Normalize status for comparison
      const bugStatus = bug.status?.toLowerCase() || 'open';
      const filterStatus = filters.status.toLowerCase();
      const statusMatch = filterStatus === "all" || 
        bugStatus === filterStatus ||
        (filterStatus === 'in_progress' && bugStatus.includes('progress'));
      
      // Normalize priority for comparison
      const bugPriority = bug.priority?.toLowerCase() || 'medium';
      const filterPriority = filters.priority.toLowerCase();
      const priorityMatch = filterPriority === "all" || bugPriority === filterPriority;
      
      // Handle assignee matching
      const bugAssigneeId = bug.assigneeId || bug.assignedTo;
      const assigneeMatch = filters.assignee === "all" || 
        bugAssigneeId === filters.assignee ||
        bugAssigneeId === parseInt(filters.assignee);
      
      return statusMatch && priorityMatch && assigneeMatch;
    });
  };

  const displayBugs = sortBugs(filterBugs(bugs));

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-20">
      <div className="max-w-7xl mx-auto p-8">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-indigo-400/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        </div>
        
        {/* Header */}
        <div className="relative flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl shadow-xl">
                🐛
              </div>
              <h1 className="text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Team Bugs
              </h1>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-xl">
              Track and manage bugs from your assigned projects
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <select
              className="px-4 py-3 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-300 dark:border-slate-600 rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-lg font-semibold"
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>

            <select
              className="px-4 py-3 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-300 dark:border-slate-600 rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all shadow-lg font-semibold"
              value={filters.priority}
              onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
            >
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>

            <select
              className="px-4 py-3 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-300 dark:border-slate-600 rounded-2xl text-slate-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all shadow-lg font-semibold"
              value={filters.assignee}
              onChange={(e) => setFilters({ ...filters, assignee: e.target.value })}
            >
              <option value="all">All Developers</option>
              {teamMembers.map(member => (
                <option key={member.id} value={member.id}>
                  {member.username}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="relative mb-8 p-4 bg-red-50/80 dark:bg-red-900/30 backdrop-blur-sm border border-red-200/50 dark:border-red-700/50 rounded-2xl text-red-600 dark:text-red-400 shadow-lg">
            {error}
          </div>
        )}

        {/* Bugs Table */}
        <div className="relative bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-900/70 backdrop-blur-2xl border border-white/20 dark:border-slate-700/30 rounded-3xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-slate-50/80 to-slate-100/80 dark:from-slate-700/50 dark:to-slate-800/50 backdrop-blur-sm">
                <tr>
                  <th className="py-6 px-6 text-left border-b border-slate-200/30 dark:border-slate-700/30">
                    <button
                      className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-bold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      onClick={() => handleSort("id")}
                    >
                      ID <FaSort className="text-slate-400 dark:text-slate-500" />
                    </button>
                  </th>
                  <th className="py-6 px-6 text-left border-b border-slate-200/30 dark:border-slate-700/30">
                    <button
                      className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-bold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      onClick={() => handleSort("title")}
                    >
                      Title <FaSort className="text-slate-400 dark:text-slate-500" />
                    </button>
                  </th>
                  <th className="py-6 px-6 text-left text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200/30 dark:border-slate-700/30">Status</th>
                  <th className="py-6 px-6 text-left text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200/30 dark:border-slate-700/30">Priority</th>
                  <th className="py-6 px-6 text-left text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200/30 dark:border-slate-700/30">Assignee</th>
                  <th className="py-6 px-6 text-left border-b border-slate-200/30 dark:border-slate-700/30">
                    <button
                      className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-bold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      onClick={() => handleSort("createdAt")}
                    >
                      Created <FaSort className="text-slate-400 dark:text-slate-500" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/30 dark:divide-slate-700/30">
                {displayBugs.map((bug) => (
                  <tr key={bug.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-all duration-200">
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-mono text-sm font-bold">
                        #{bug.id}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-900 dark:text-white">{bug.title}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg ${
                        bug.status?.toLowerCase() === 'resolved' ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white' :
                        (bug.status?.toLowerCase() === 'in progress' || bug.status?.toLowerCase() === 'in_progress') ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' :
                        'bg-gradient-to-r from-red-500 to-rose-500 text-white'
                      }`}>
                        <div className="w-2 h-2 rounded-full bg-white/30 mr-2"></div>
                        {bug.status || 'Open'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg ${
                        bug.priority?.toLowerCase() === 'high' ? 'bg-gradient-to-r from-red-500 to-rose-500 text-white' :
                        bug.priority?.toLowerCase() === 'medium' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' :
                        'bg-gradient-to-r from-emerald-500 to-green-500 text-white'
                      }`}>
                        {bug.priority?.toLowerCase() === 'high' ? '🚨' : bug.priority?.toLowerCase() === 'medium' ? '⚠️' : '🟢'}
                        <span className="ml-2 capitalize">{bug.priority || 'Medium'}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        {(() => {
                          const assigneeId = bug.assigneeId || bug.assignedTo;
                          const assignee = teamMembers.find(member => 
                            member.id === assigneeId || 
                            member.id === parseInt(assigneeId) ||
                            member.username === assigneeId
                          );
                          return (
                            <>
                              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                                {assignee?.username?.[0]?.toUpperCase() || '?'}
                              </div>
                              <span className="text-slate-700 dark:text-slate-300 font-semibold">
                                {assignee?.username || assigneeId || 'Unassigned'}
                              </span>
                            </>
                          );
                        })()}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300 font-medium">{new Date(bug.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {!displayBugs.length && (
          <div className="text-center py-20">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center mx-auto mb-6">
              <span className="text-6xl">🔍</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-xl mb-4">No bugs match your current filters</p>
            <p className="text-slate-400 dark:text-slate-500">Try adjusting your filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
