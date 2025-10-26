import React, { useState, useEffect } from 'react';
import { getAllUsers } from '../services/authService';
import UserIcon from './icons/UserIcon';

interface DashboardProps {
  user: { email: string };
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [users, setUsers] = useState<{ email: string }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      try {
        const allUsers = await getAllUsers();
        setUsers(allUsers);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-white/60 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-200 dark:border-purple-500/20 z-10 text-slate-900 dark:text-white animate-fade-in transition-colors duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Welcome!</h2>
        <button
          onClick={onLogout}
          className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-red-600 to-pink-600 rounded-lg hover:from-red-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-100 dark:focus:ring-offset-slate-900 focus:ring-red-500 transition-all duration-300 transform hover:scale-105"
        >
          Logout
        </button>
      </div>
      <p className="text-center text-gray-600 dark:text-gray-300">
        You are logged in as: <span className="font-semibold text-purple-600 dark:text-purple-400">{user.email}</span>
      </p>

      <div className="border-t border-slate-200 dark:border-slate-700 pt-6">
        <h3 className="text-xl font-semibold text-center mb-4">All Registered Users</h3>
        {isLoading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 dark:border-purple-400"></div>
          </div>
        ) : (
          <ul className="space-y-3 max-h-60 overflow-y-auto pr-2">
            {users.length > 0 ? users.map((u) => (
              <li 
                key={u.email} 
                className="flex items-center p-3 bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg"
              >
                <UserIcon className="w-5 h-5 text-gray-500 dark:text-gray-400 mr-3 flex-shrink-0" />
                <span className="truncate">{u.email}</span>
              </li>
            )) : <p className="text-center text-gray-500">No other users registered.</p>}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;