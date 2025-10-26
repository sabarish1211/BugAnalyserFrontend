import React from 'react';
import { Link } from 'react-router-dom';

export default function ProjectCard({ project, onEdit, onDelete }) {
  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'project-status-active';
      case 'completed':
        return 'project-status-completed';
      case 'on hold':
        return 'project-status-hold';
      default:
        return 'project-status-default';
    }
  };

  return (
    <div className="card hover:shadow-lg group">
      <div className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
              {project.projectName}
            </h3>
            <span className={`badge mt-2 ${getStatusClass(project.status)}`}>
              {project.status}
            </span>
          </div>
          <div className="flex space-x-2 ml-4">
            {onEdit && (
              <button
                onClick={() => onEdit(project)}
                className="btn-icon btn-secondary"
                title="Edit project"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(project.id)}
                className="btn-icon btn-danger"
                title="Delete project"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
          </div>
        </div>

        <p className="text-gray-600 mb-6 line-clamp-2">
          {project.description || "No description available"}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex flex-col space-y-1">
            <span className="text-sm text-gray-500">Start Date</span>
            <span className="text-sm font-medium text-gray-900">
              {new Date(project.startDate).toLocaleDateString()}
            </span>
          </div>
          <div className="flex flex-col space-y-1">
            <span className="text-sm text-gray-500">Due Date</span>
            <span className="text-sm font-medium text-gray-900">
              {new Date(project.endDate).toLocaleDateString()}
            </span>
          </div>
        </div>

        {project.team && (
          <div className="mb-6">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="text-sm font-medium text-gray-900">
                {project.team.teamName}
              </span>
            </div>
          </div>
        )}

        <div className="border-t border-gray-100 pt-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="relative w-48 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-primary-500 rounded-full transition-all duration-300"
                  style={{ width: `${project.progress || 0}%` }}
                />
              </div>
              <span className="text-sm font-medium text-gray-900">
                {project.progress || 0}%
              </span>
            </div>
            <Link
              to={`/project/${project.id}`}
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
    </div>
  );
}