import React from 'react';
import { User, Settings, Bell, LogOut } from 'lucide-react';

interface HeaderProps {
  userRole: 'teacher' | 'student';
  onRoleToggle: (role: 'teacher' | 'student') => void;
}

export function Header({ userRole, onRoleToggle }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-indigo-600">LinguaClass</h1>
          <span className="text-sm text-gray-500">Language Learning Platform</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => onRoleToggle(userRole === 'teacher' ? 'student' : 'teacher')}
            className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 transition-colors"
          >
            Switch to {userRole === 'teacher' ? 'Student' : 'Teacher'} View
          </button>
          
          <button className="p-2 text-gray-500 hover:text-gray-700 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          <button className="p-2 text-gray-500 hover:text-gray-700">
            <Settings className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-2 pl-4 border-l border-gray-200">
            <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {userRole === 'teacher' ? 'Teacher' : 'Student'}
              </p>
              <p className="text-xs text-gray-500">user@example.com</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}