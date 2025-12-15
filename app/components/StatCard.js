'use client';

import { Users, TrendingUp, Clock, Activity, ArrowUp, ArrowDown } from 'lucide-react';

const iconMap = {
  Users,
  TrendingUp,
  Clock,
  Activity,
};

const colorClasses = {
  indigo: 'bg-indigo-50 text-indigo-600',
  green: 'bg-green-50 text-green-600',
  yellow: 'bg-yellow-50 text-yellow-600',
  red: 'bg-red-50 text-red-600',
};

export default function StatCard({ title, value, change, isPositive, icon, color }) {
  const Icon = iconMap[icon];
  
  return (
    <div className="card group hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <div className={`p-3 rounded-xl ${colorClasses[color]}`}>
          <Icon size={22} />
        </div>
      </div>
      
      <div className="mb-2">
        <span className="text-2xl font-bold text-gray-900">{value}</span>
      </div>
      
      <div className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-lg w-fit ${isPositive ? 'stat-change positive' : 'stat-change negative'}`}>
        {isPositive ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
        <span>{Math.abs(change)}%</span>
        <span className="text-gray-500 font-normal">from last month</span>
      </div>
    </div>
  );
}