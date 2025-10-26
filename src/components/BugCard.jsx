// src/components/BugCard.jsx
import { Link } from "react-router-dom";

export default function BugCard({ bug }) {
  return (
    <div className="card hover:shadow-lg">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-lg font-semibold text-gray-900 flex-1">{bug.title}</h2>
          <span className={`badge ml-2 ${
            bug.priority === 'HIGH' ? 'priority-high' :
            bug.priority === 'MEDIUM' ? 'priority-medium' :
            'priority-low'
          }`}>
            {bug.priority}
          </span>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Status</span>
            <span className={`badge ${
              bug.status === 'OPEN' ? 'bug-status-open' :
              bug.status === 'IN_PROGRESS' ? 'bug-status-in-progress' :
              bug.status === 'RESOLVED' ? 'bug-status-resolved' :
              'bug-status-closed'
            }`}>
              {bug.status}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Project</span>
            <span className="text-sm font-medium text-gray-900">
              {bug.project?.projectName || "N/A"}
            </span>
          </div>

          {bug.assignedTo && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Assigned To</span>
              <span className="text-sm font-medium text-gray-900">
                {bug.assignedTo}
              </span>
            </div>
          )}

          {bug.lastUpdated && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Last Updated</span>
              <span className="text-sm text-gray-600">
                {new Date(bug.lastUpdated).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <Link
            to={`/tester/viewbug/${bug.bugId}`}
            className="btn btn-primary inline-flex items-center"
          >
            <span>View Details</span>
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
