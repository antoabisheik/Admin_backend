import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  TrendingUp,
  Dumbbell,
  CreditCard,
  BarChart3,
  Activity,
  Settings,
  ChevronDown,
  Megaphone,
} from 'lucide-react';
import clsx from 'clsx';
import smartanLogo from '../../assets/smartan-logo.svg';

interface MenuItem {
  label: string;
  icon: React.ReactNode;
  path?: string;
  submenu?: { label: string; path: string }[];
}

const menuItems: MenuItem[] = [
  {
    label: 'Dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    path: '/',
  },
  {
    label: 'Trainers',
    icon: <Users className="w-5 h-5" />,
    path: '/trainers',
  },
  {
    label: 'Trainees',
    icon: <GraduationCap className="w-5 h-5" />,
    path: '/trainees',
  },
  {
    label: 'Utilization',
    icon: <TrendingUp className="w-5 h-5" />,
    path: '/utilization',
  },
  {
    label: 'Equipment',
    icon: <Dumbbell className="w-5 h-5" />,
    path: '/equipment',
  },
  {
    label: 'Billing',
    icon: <CreditCard className="w-5 h-5" />,
    submenu: [
      { label: 'Plans', path: '/billing/plans' },
      { label: 'Invoices', path: '/billing/invoices' },
      { label: 'Payments', path: '/billing/payments' },
    ],
  },
  {
    label: 'Promotions',
    icon: <Megaphone className="w-5 h-5" />,
    submenu: [
      { label: 'Create Promotion', path: '/promotions/create' },
      { label: 'Promotions History', path: '/promotions/history' },
    ],
  },
  {
    label: 'Reports',
    icon: <BarChart3 className="w-5 h-5" />,
    path: '/reports',
  },
  {
    label: 'Smartan Health',
    icon: <Activity className="w-5 h-5" />,
    path: '/system-health',
  },
  {
    label: 'Settings',
    icon: <Settings className="w-5 h-5" />,
    path: '/settings',
  },
];

export const Sidebar: React.FC = () => {
  const [openSubmenu, setOpenSubmenu] = React.useState<string | null>(null);

  const toggleSubmenu = (label: string) => {
    setOpenSubmenu(openSubmenu === label ? null : label);
  };

  return (
    <aside className="w-64 bg-gradient-to-b from-white to-gray-50/50 border-r border-gray-200/50 min-h-screen flex flex-col shadow-xl backdrop-blur-sm">
      {/* Logo with gradient background */}
      <div className="p-6 border-b border-gray-200/50 bg-gradient-to-br from-primary-50/30 to-transparent">
        <div className="flex items-center justify-center">
          <img
            src={smartanLogo}
            alt="Smartan"
            className="h-10 w-auto transition-transform duration-300 hover:scale-110"
          />
        </div>
        <p className="text-xs text-center font-semibold text-gray-600 mt-2 uppercase tracking-wider">Academy Admin</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <div key={item.label}>
            {item.submenu ? (
              <>
                <button
                  onClick={() => toggleSubmenu(item.label)}
                  className={clsx(
                    'w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    'text-gray-700 hover:bg-gray-100'
                  )}
                >
                  <div className="flex items-center space-x-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <ChevronDown
                    className={clsx(
                      'w-4 h-4 transition-transform',
                      openSubmenu === item.label && 'rotate-180'
                    )}
                  />
                </button>
                {openSubmenu === item.label && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.submenu.map((subItem) => (
                      <NavLink
                        key={subItem.path}
                        to={subItem.path}
                        className={({ isActive }) =>
                          clsx(
                            'block px-3 py-2 rounded-lg text-sm transition-all duration-300',
                            isActive
                              ? 'bg-primary/10 text-primary font-semibold'
                              : 'text-gray-600 hover:bg-primary-50/30 hover:text-primary'
                          )
                        }
                      >
                        {subItem.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink
                to={item.path!}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300',
                    isActive
                      ? 'bg-gradient-primary text-white shadow-glow scale-105'
                      : 'text-gray-700 hover:bg-primary-50/50 hover:text-primary hover:scale-105'
                  )
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
};
