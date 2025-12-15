'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, Smartphone, Monitor, Tablet } from 'lucide-react';

export default function VisitorsChart() {
  const [timeRange, setTimeRange] = useState('month');

  const data = [
    { month: 'Jan', desktop: 4200, mobile: 2400, tablet: 1200 },
    { month: 'Feb', desktop: 3800, mobile: 1398, tablet: 900 },
    { month: 'Mar', desktop: 3200, mobile: 9800, tablet: 800 },
    { month: 'Apr', desktop: 3780, mobile: 3908, tablet: 1100 },
    { month: 'May', desktop: 2890, mobile: 4800, tablet: 700 },
    { month: 'Jun', desktop: 3390, mobile: 3800, tablet: 950 },
    { month: 'Jul', desktop: 4490, mobile: 4300, tablet: 1300 },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
          <p className="font-medium text-gray-900 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: <span className="font-medium">{entry.value.toLocaleString()}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-1">Website Visitors</h2>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <TrendingUp size={16} className="text-green-500" />
            <span>12.5% increase from last month</span>
          </div>
        </div>
        
        <div className="flex gap-2 mt-4 sm:mt-0">
          {['week', 'month', 'quarter', 'year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${timeRange === range ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area type="monotone" dataKey="mobile" name="Mobile" stackId="1" stroke="#4ade80" fill="#4ade80" fillOpacity={0.6} />
            <Area type="monotone" dataKey="desktop" name="Desktop" stackId="1" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
            <Area type="monotone" dataKey="tablet" name="Tablet" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-50 rounded-lg">
            <Monitor size={20} className="text-indigo-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Desktop</p>
            <p className="text-lg font-semibold">12,450</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-50 rounded-lg">
            <Smartphone size={20} className="text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Mobile</p>
            <p className="text-lg font-semibold">9,870</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-yellow-50 rounded-lg">
            <Tablet size={20} className="text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Tablet</p>
            <p className="text-lg font-semibold">2,269</p>
          </div>
        </div>
      </div>
    </div>
  );
}