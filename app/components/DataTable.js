'use client';

import { MoreVertical, Eye, Edit, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { useState } from 'react';

export default function DataTable() {
  const [sortField, setSortField] = useState('campaign');
  const [sortDirection, setSortDirection] = useState('asc');

  const data = [
    {
      id: 1,
      campaign: 'Summer Sale 2024',
      status: 'active',
      budget: '$5,000',
      spent: '$3,450',
      clicks: '12.4K',
      conversions: 245,
      roi: '28.5%',
      trend: 'up',
    },
    {
      id: 2,
      campaign: 'Product Launch',
      status: 'pending',
      budget: '$8,000',
      spent: '$2,100',
      clicks: '8.2K',
      conversions: 120,
      roi: '15.2%',
      trend: 'up',
    },
    {
      id: 3,
      campaign: 'Brand Awareness',
      status: 'active',
      budget: '$12,000',
      spent: '$9,800',
      clicks: '45.1K',
      conversions: 890,
      roi: '32.7%',
      trend: 'up',
    },
    {
      id: 4,
      campaign: 'Holiday Special',
      status: 'inactive',
      budget: '$6,500',
      spent: '$6,500',
      clicks: '22.3K',
      conversions: 410,
      roi: '24.1%',
      trend: 'down',
    },
    {
      id: 5,
      campaign: 'Customer Retention',
      status: 'active',
      budget: '$4,200',
      spent: '$2,800',
      clicks: '10.5K',
      conversions: 185,
      roi: '19.8%',
      trend: 'up',
    },
  ];

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      active: 'status-badge active',
      pending: 'status-badge pending',
      inactive: 'status-badge inactive',
    };
    return <span className={styles[status]}>{status.charAt(0).toUpperCase() + status.slice(1)}</span>;
  };

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Campaign Performance</h2>
          <p className="text-sm text-gray-500 mt-1">Latest marketing campaign metrics</p>
        </div>
        <div className="flex gap-3 mt-4 sm:mt-0">
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
            Export
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
            New Campaign
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th 
                className="text-left py-3 px-4 text-sm font-semibold text-gray-600 cursor-pointer"
                onClick={() => handleSort('campaign')}
              >
                Campaign
                {sortField === 'campaign' && (
                  <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
              <th 
                className="text-left py-3 px-4 text-sm font-semibold text-gray-600 cursor-pointer"
                onClick={() => handleSort('budget')}
              >
                Budget
                {sortField === 'budget' && (
                  <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Spent</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Clicks</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Conversions</th>
              <th 
                className="text-left py-3 px-4 text-sm font-semibold text-gray-600 cursor-pointer"
                onClick={() => handleSort('roi')}
              >
                ROI
                {sortField === 'roi' && (
                  <span className="ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id} className="table-row">
                <td className="py-3 px-4">
                  <div className="font-medium">{row.campaign}</div>
                </td>
                <td className="py-3 px-4">{getStatusBadge(row.status)}</td>
                <td className="py-3 px-4 font-medium">{row.budget}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{row.spent}</span>
                    <span className="text-xs text-gray-500">({(parseFloat(row.spent.replace('$', '')) / parseFloat(row.budget.replace('$', '')) * 100).toFixed(0)}%)</span>
                  </div>
                </td>
                <td className="py-3 px-4 font-medium">{row.clicks}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{row.conversions}</span>
                    <span className="text-xs text-gray-500">
                      ({(row.conversions / parseInt(row.clicks) * 100).toFixed(1)}%)
                    </span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <span className={`font-medium ${row.roi > '20%' ? 'text-green-600' : 'text-yellow-600'}`}>
                      {row.roi}
                    </span>
                    {row.trend === 'up' ? (
                      <TrendingUp size={16} className="text-green-500" />
                    ) : (
                      <TrendingDown size={16} className="text-red-500" />
                    )}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                      <Eye size={18} className="text-gray-600" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                      <Edit size={18} className="text-gray-600" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                      <MoreVertical size={18} className="text-gray-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
        <div className="text-sm text-gray-500">
          Showing <span className="font-medium">5</span> of <span className="font-medium">24</span> campaigns
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors">
            Previous
          </button>
          <button className="px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}