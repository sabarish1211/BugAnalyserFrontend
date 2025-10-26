import React from 'react';

export default function UserCard({ user, onEdit, onDelete }) {
  const getRoleClass = (role) => {
    switch (role?.toLowerCase()) {
      case 'admin':
        return 'role-admin';
      case 'manager':
        return 'role-manager';
      case 'developer':
        return 'role-developer';
      case 'tester':
        return 'role-tester';
      default:
        return 'role-default';
    }
  };

  return (
    <div className="card hover:shadow-lg group">
      <div className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-xl font-bold">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div className={`absolute bottom-0 right-0 w-4 h-4 border-2 border-white rounded-full ${
                user.isOnline ? 'bg-green-400' : 'bg-gray-300'
              }`}></div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                {user.username}
              </h3>
              <p className="text-sm text-gray-500">{user.email}</p>
              <span className={`badge mt-2 ${getRoleClass(user.role)}`}>
                {user.role}
              </span>
            </div>
          </div>
          <div className="flex space-x-2 ml-4">
            {onEdit && (
              <button
                onClick={() => onEdit(user)}
                className="btn-icon btn-secondary"
                title="Edit user"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(user.id)}
                className="btn-icon btn-danger"
                title="Delete user"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors">
            <div className="text-sm font-medium text-gray-500 mb-1">Assigned Bugs</div>
            <div className="text-2xl font-bold text-primary-600">{user.assignedBugs || 0}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors">
            <div className="text-sm font-medium text-gray-500 mb-1">Resolved Bugs</div>
            <div className="text-2xl font-bold text-primary-600">{user.resolvedBugs || 0}</div>
          </div>
        </div>

        {user.team && (
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Current Team</h4>
            <div className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-gray-900">{user.team.teamName}</div>
                  <div className="text-sm text-gray-500">{user.team.role || 'Member'}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {user.projects && user.projects.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Active Projects</h4>
            <div className="space-y-2">
              {user.projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-lg px-3 py-2 hover:bg-gray-100 transition-colors flex items-center justify-between"
                >
                  <span className="text-sm font-medium text-gray-900">
                    {project.projectName}
                  </span>
                  {project.role && (
                    <span className="text-xs text-gray-500">
                      {project.role}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-gray-100 pt-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Joined: </span>
              <span className="font-medium text-gray-900">
                {new Date(user.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div className="text-right">
              <span className="text-gray-500">Last active: </span>
              <span className="font-medium text-gray-900">
                {new Date(user.lastActive || user.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
