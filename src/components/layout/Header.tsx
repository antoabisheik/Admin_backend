import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu } from '@headlessui/react';
import { User, LogOut, Bell } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 px-8 py-4 shadow-soft">
      <div className="flex items-center justify-between">
        {/* Breadcrumbs or page title can go here */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">
            {/* Dynamic page title */}
          </h2>
        </div>

        {/* Right side - Notifications and User Menu */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="relative p-3 text-gray-400 hover:text-primary rounded-xl hover:bg-primary-50 transition-all duration-300 group">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full animate-pulse" />
          </button>

          {/* User Menu */}
          <Menu as="div" className="relative">
            <Menu.Button className="flex items-center space-x-3 px-4 py-2 rounded-xl hover:bg-primary-50 transition-all duration-300 group">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-glow group-hover:scale-110 transition-transform duration-300">
                {user?.email?.charAt(0).toUpperCase()}
              </div>
              <div className="text-left hidden md:block">
                <p className="text-sm font-medium text-gray-900">
                  {user?.displayName || user?.email}
                </p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
            </Menu.Button>

            <Menu.Items className="absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-strong border border-gray-100 py-2 focus:outline-none z-10 animate-slide-down">
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => navigate('/settings')}
                    className={`${
                      active ? 'bg-primary-50 text-primary' : 'text-gray-700'
                    } flex items-center w-full px-4 py-3 text-sm font-medium transition-all duration-200 rounded-lg mx-2`}
                  >
                    <User className="w-4 h-4 mr-3" />
                    Profile Settings
                  </button>
                )}
              </Menu.Item>
              <div className="h-px bg-gray-100 my-2 mx-2" />
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={handleLogout}
                    className={`${
                      active ? 'bg-red-50 text-error' : 'text-error'
                    } flex items-center w-full px-4 py-3 text-sm font-medium transition-all duration-200 rounded-lg mx-2`}
                  >
                    <LogOut className="w-4 h-4 mr-3" />
                    Logout
                  </button>
                )}
              </Menu.Item>
            </Menu.Items>
          </Menu>
        </div>
      </div>
    </header>
  );
};
