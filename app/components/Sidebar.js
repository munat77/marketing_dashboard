'use client';

import { useState } from 'react';
import { 
  LayoutDashboard, 
  Megaphone, 
  Users, 
  PieChart,
  Mail,
  BadgeDollarSign,
  Settings,
  FileText,
  UserCog,
  Settings2,
  HelpCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';

const iconMap = {
  LayoutDashboard,
  Megaphone,
  Users,
  PieChart,
  Mail,
  BadgeDollarSign,
  Settings,
  FileText,
  UserCog,
  Settings2,
  HelpCircle,
};

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState('Dashboard');

  const menuSections = [
    {
      title: 'Main',
      items: [
        { icon: 'LayoutDashboard', label: 'Dashboard' },
        { icon: 'Megaphone', label: 'Campaigns' },
        { icon: 'Users', label: 'Audience' },
        { icon: 'PieChart', label: 'Analytics' },
      ],
    },
    {
      title: 'Tools',
      items: [
        { icon: 'Mail', label: 'Email Marketing' },
        { icon: 'BadgeDollarSign', label: 'Ads Manager' },
        { icon: 'Settings', label: 'Automation' },
        { icon: 'FileText', label: 'Reports' },
      ],
    },
    {
      title: 'Settings',
      items: [
        { icon: 'UserCog', label: 'Account' },
        { icon: 'Settings2', label: 'Preferences' },
        { icon: 'HelpCircle', label: 'Help & Support' },
      ],
    },
  ];

  return (
    <aside className={`bg-white border-r border-gray-200 flex flex-col h-screen transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'}`}>
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Analytix
              </span>
            </div>
          )}
          {collapsed && (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto p-4">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-8">
            {!collapsed && (
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
                {section.title}
              </h3>
            )}
            <ul className="space-y-1">
              {section.items.map((item) => {
                const Icon = iconMap[item.icon];
                const isActive = activeItem === item.label;
                
                return (
                  <li key={item.label}>
                    <Link
                      href="#"
                      onClick={() => setActiveItem(item.label)}
                      className={`sidebar-link ${isActive ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`}
                    >
                      <Icon size={20} className={isActive ? 'text-indigo-600' : 'text-gray-500'} />
                      {!collapsed && <span>{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User Profile */}
      <div className={`border-t border-gray-200 p-4 ${collapsed ? 'text-center' : ''}`}>
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
            JD
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">John Dawson</p>
              <p className="text-xs text-gray-500 truncate">Marketing Director</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}