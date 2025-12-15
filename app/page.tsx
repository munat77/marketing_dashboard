"use client";

import { useState, useEffect } from 'react';
import pkg from '../package.json';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  BarChart3, 
  Users, 
  TrendingUp, 
  Clock, 
  DollarSign,
  Bell,
  Search,
  Menu,
  X,
  ChevronDown,
  MoreVertical,
  Download,
  Filter,
  Plus,
  ChevronLeft,
  ChevronRight,
  LineChart,
  PieChart as PieChartIcon,
  Monitor,
  Smartphone,
  Tablet,
  RefreshCw,
  Activity,
  Eye,
  Edit,
  Trash2,
  Settings,
  FileText
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart as ReLineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { format, subDays, eachDayOfInterval } from 'date-fns';

export default function Dashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const currentUser = 'Emiyer Tilahun';
  const APP_VERSION = pkg?.version || '2.1.0';
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('month');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(3);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationList, setNotificationList] = useState<any[]>([
    { id: 1, text: 'Campaign "Summer Sale 2024" reached 10k clicks', time: '2h ago' },
    { id: 2, text: 'New report generated: Export 2025-12-15', time: '1d ago' },
    { id: 3, text: 'Q4 Promotion budget updated', time: '3d ago' }
  ]);
  const addNotification = (text: string) => {
    const id = Date.now();
    const time = 'just now';
    setNotificationList(prev => [{ id, text, time }, ...prev]);
    setNotifications(prev => prev + 1);
  };
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editTrigger, setEditTrigger] = useState('');
  const [selectedCampaigns, setSelectedCampaigns] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportRange, setReportRange] = useState('month');
  const [reportFormat, setReportFormat] = useState('pdf');
  const [reports, setReports] = useState<any[]>([]);
  const [automationRules, setAutomationRules] = useState<any[]>([]);
  const ITEMS_PER_PAGE = 5;
  
  // Chart data states
  const [visitorData, setVisitorData] = useState<any[]>([]);
  const [conversionData, setConversionData] = useState<any[]>([]);
  const [trafficData, setTrafficData] = useState<any[]>([]);
  const [revenueData, setRevenueData] = useState<any[]>([]);

  useEffect(() => {
    const checkMobile = () => {
      setMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Generate initial chart data
    generateChartData();

    // Sync tab state with URL (initial)
    const tab = searchParams?.get ? searchParams.get('tab') : undefined;
    if (tab) setActiveTab(tab);
    const modal = searchParams?.get ? searchParams.get('modal') : undefined;
    if (modal === 'generate') setReportModalOpen(true);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // React to URL changes (tab / modal)
  useEffect(() => {
    const tab = searchParams?.get ? searchParams.get('tab') : undefined;
    if (tab) setActiveTab(tab);
    const modal = searchParams?.get ? searchParams.get('modal') : undefined;
    setReportModalOpen(modal === 'generate');
  }, [searchParams]);

  const generateChartData = () => {
    // Generate visitor data
    const days = eachDayOfInterval({
      start: subDays(new Date(), 30),
      end: new Date()
    });
    
    const visitorData = days.map((day, index) => ({
      date: format(day, 'MMM dd'),
      desktop: Math.floor(Math.random() * 5000) + 2000,
      mobile: Math.floor(Math.random() * 4000) + 1500,
      tablet: Math.floor(Math.random() * 2000) + 500,
      total: Math.floor(Math.random() * 9000) + 4000
    }));
    setVisitorData(visitorData);

    // Generate conversion data
    const conversionData = days.map((day, index) => ({
      date: format(day, 'MMM dd'),
      rate: (Math.random() * 5 + 1).toFixed(2),
      goal: 3.5
    }));
    setConversionData(conversionData);

    // Generate traffic source data
    const trafficSources = [
      { name: 'Social Media', value: 35, color: '#6366f1' },
      { name: 'Email', value: 25, color: '#10b981' },
      { name: 'Search Ads', value: 20, color: '#f59e0b' },
      { name: 'Direct', value: 15, color: '#ef4444' },
      { name: 'Referral', value: 5, color: '#8b5cf6' }
    ];
    setTrafficData(trafficSources);

    // Generate revenue data
    const revenueData = [
      { month: 'Jan', revenue: 8500, profit: 4200 },
      { month: 'Feb', revenue: 9200, profit: 4800 },
      { month: 'Mar', revenue: 10500, profit: 5200 },
      { month: 'Apr', revenue: 9800, profit: 4900 },
      { month: 'May', revenue: 12450, profit: 6200 },
      { month: 'Jun', revenue: 14200, profit: 7100 },
      { month: 'Jul', revenue: 15800, profit: 7900 }
    ];
    setRevenueData(revenueData);
    setLastRefresh(new Date());
  };

  // Helpers to parse formatted numbers like "$12,300", "12.4K", "1.2M"
  const parseCurrency = (value: string | number) => {
    if (typeof value === 'number') return value;
    return Number(String(value).replace(/[^0-9.-]+/g, '')) || 0;
  };

  const parseCount = (value: string | number) => {
    if (typeof value === 'number') return value;
    const s = String(value).toUpperCase().trim();
    if (s.endsWith('K')) return parseFloat(s.replace('K', '')) * 1000;
    if (s.endsWith('M')) return parseFloat(s.replace('M', '')) * 1000000;
    return Number(s.replace(/[^0-9.-]+/g, '')) || 0;
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      generateChartData();
      setIsRefreshing(false);
      addNotification('Dashboard data refreshed');
    }, 1000);
  };

  const handleExport = () => {
    // Create export data
    const exportData = {
      timestamp: new Date().toISOString(),
      stats: stats,
      campaigns: campaigns,
      visitorData: visitorData.slice(-7)
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `marketing-dashboard-export-${format(new Date(), 'yyyy-MM-dd')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    // Save to reports list
    setReports(prev => [{ id: Date.now(), name: `Export ${format(new Date(), 'yyyy-MM-dd')}`, type: 'export', date: new Date().toISOString(), data: exportData }, ...prev]);

    alert('Data exported successfully!');
    addNotification(`Data exported (${format(new Date(), 'yyyy-MM-dd')})`);
  };

  const handleOpenReportModal = () => setReportModalOpen(true);
  const handleCloseReportModal = () => setReportModalOpen(false);

  const handleGenerateReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      forTab: activeTab,
      range: reportRange,
      campaigns,
      visitorData: visitorData.slice(-30)
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `report-${activeTab}-${format(new Date(), 'yyyy-MM-dd')}.${reportFormat === 'csv' ? 'csv' : 'json'}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Save to reports list
    setReports(prev => [{ id: Date.now(), name: `Report ${activeTab} ${format(new Date(), 'yyyy-MM-dd')}`, type: 'report', date: new Date().toISOString(), data: reportData }, ...prev]);

    alert('Report generated');
    handleCloseReportModal();
    addNotification(`Report generated for ${activeTab}`);
  };

  

  const handleCampaignAction = (campaignId: number, action: string) => {
    alert(`${action} action triggered for campaign ${campaignId}`);
    addNotification(`${action} action triggered for campaign ${campaignId}`);
  };

  const handleDeleteAutomation = (index: number) => {
    const name = automationRules[index]?.name || 'rule';
    setAutomationRules(prev => prev.filter((_, i) => i !== index));
    addNotification(`Automation rule deleted: ${name}`);
  };

  const handleEditAutomation = (index: number) => {
    const rule = automationRules[index];
    setEditIndex(index);
    setEditName(rule?.name || '');
    setEditTrigger(rule?.trigger || '');
    setEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    if (editIndex === null) return;
    if (!editName.trim()) return alert('Enter rule name');
    setAutomationRules(prev => prev.map((r, i) => i === editIndex ? { ...r, name: editName.trim(), trigger: editTrigger.trim() } : r));
    setEditModalOpen(false);
    setEditIndex(null);
    setEditName('');
    setEditTrigger('');
    addNotification(`Automation rule updated: ${editName}`);
  };

  const handleToggleNotifications = () => {
    setShowNotifications(prev => !prev);
    if (notifications > 0) {
      // Optionally mark as read when opened
      // setNotifications(0);
    }
  };

  const toggleCampaignSelection = (campaignId: number) => {
    setSelectedCampaigns(prev => 
      prev.includes(campaignId) 
        ? prev.filter(id => id !== campaignId)
        : [...prev, campaignId]
    );
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= Math.ceil(campaigns.length / ITEMS_PER_PAGE)) {
      setCurrentPage(page);
    }
  };

  const stats = [
    {
      title: 'Total Visitors',
      value: '24,589',
      change: '+12.5%',
      icon: Users,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      data: visitorData
    },
    {
      title: 'Conversion Rate',
      value: '3.42%',
      change: '+5.2%',
      icon: TrendingUp,
      color: 'bg-green-500',
      textColor: 'text-green-600',
      bgColor: 'bg-green-50',
      data: conversionData
    },
    {
      title: 'Avg. Session',
      value: '4m 32s',
      change: '-2.1%',
      icon: Clock,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Revenue',
      value: '$12,450',
      change: '+8.7%',
      icon: DollarSign,
      color: 'bg-purple-500',
      textColor: 'text-purple-600',
      bgColor: 'bg-purple-50',
      data: revenueData
    }
  ];

  const [campaigns, setCampaigns] = useState<any[]>([
    { id: 1, name: 'Summer Sale 2024', status: 'active', budget: '$5,000', spent: '$3,450', clicks: '12.4K', conversions: 245, roi: '28.5%' },
    { id: 2, name: 'Product Launch', status: 'pending', budget: '$8,000', spent: '$2,100', clicks: '8.2K', conversions: 120, roi: '15.2%' },
    { id: 3, name: 'Brand Awareness', status: 'active', budget: '$12,000', spent: '$9,800', clicks: '45.1K', conversions: 890, roi: '32.7%' },
    { id: 4, name: 'Holiday Special', status: 'inactive', budget: '$6,500', spent: '$6,500', clicks: '22.3K', conversions: 410, roi: '24.1%' },
    { id: 5, name: 'Customer Retention', status: 'active', budget: '$4,200', spent: '$2,800', clicks: '10.5K', conversions: 185, roi: '19.8%' },
    { id: 6, name: 'Q4 Promotion', status: 'pending', budget: '$15,000', spent: '$3,200', clicks: '18.7K', conversions: 320, roi: '12.4%' },
    { id: 7, name: 'Mobile App Launch', status: 'active', budget: '$7,500', spent: '$5,100', clicks: '32.1K', conversions: 540, roi: '25.6%' },
  ]);

  const handleNewCampaign = () => {
    const newCampaign = {
      id: campaigns.length + 1,
      name: `New Campaign ${campaigns.length + 1}`,
      status: 'pending',
      budget: '$0',
      spent: '$0',
      clicks: '0',
      conversions: 0,
      roi: '0%'
    };

    // Add to state
    setCampaigns(prev => [...prev, newCampaign]);
    // Move to last page so user can see the new campaign
    setCurrentPage(Math.ceil((campaigns.length + 1) / ITEMS_PER_PAGE));

    // Feedback
    alert(`New campaign "${newCampaign.name}" created!`);
    addNotification(`Campaign created: ${newCampaign.name}`);
  };

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3, active: true },
    { id: 'audience', label: 'Audience', icon: Users },
    { id: 'campaigns', label: 'Campaigns', icon: DollarSign },
    { id: 'analytics', label: 'Analytics', icon: Activity },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'automation', label: 'Automation', icon: Settings }
  ];

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'active': 
        return (
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            Active
          </span>
        );
      case 'pending': 
        return (
          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium flex items-center gap-1">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            Pending
          </span>
        );
      case 'inactive': 
        return (
          <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium flex items-center gap-1">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            Inactive
          </span>
        );
      default: return null;
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
          <p className="font-medium text-gray-900 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: <span className="font-medium">{entry.value.toLocaleString()}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Small inline automation form component
  const AutomationForm = ({ onCreate }: { onCreate: (rule: any) => void }) => {
    const [name, setName] = useState('');
    const [trigger, setTrigger] = useState('conversion>100');
    return (
      <div className="border rounded p-3">
        <div className="mb-2">
          <label className="text-sm text-gray-600">Rule name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full mt-1 border rounded px-2 py-1" />
        </div>
        <div className="mb-2">
          <label className="text-sm text-gray-600">Trigger</label>
          <input value={trigger} onChange={(e) => setTrigger(e.target.value)} className="w-full mt-1 border rounded px-2 py-1" />
        </div>
        <div className="text-right">
          <button onClick={() => { if (!name) return alert('Enter name'); onCreate({ name, trigger }); setName(''); setTrigger('conversion>100'); }} className="px-3 py-1 bg-blue-600 text-white rounded">Create</button>
        </div>
      </div>
    );
  };

  const renderVisitorChart = () => (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={visitorData.slice(-14)}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="date" stroke="#666" />
        <YAxis stroke="#666" />
        <Tooltip content={<CustomTooltip />} />
        <Legend />
        <Area type="monotone" dataKey="mobile" name="Mobile" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
        <Area type="monotone" dataKey="desktop" name="Desktop" stackId="1" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
        <Area type="monotone" dataKey="tablet" name="Tablet" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
      </AreaChart>
    </ResponsiveContainer>
  );

  const renderConversionChart = () => (
    <ResponsiveContainer width="100%" height="100%">
      <ReLineChart data={conversionData.slice(-14)}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="date" stroke="#666" />
        <YAxis stroke="#666" />
        <Tooltip content={<CustomTooltip />} />
        <Legend />
        <Line type="monotone" dataKey="rate" name="Conversion Rate" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
        <Line type="monotone" dataKey="goal" name="Goal" stroke="#6366f1" strokeWidth={2} strokeDasharray="5 5" />
      </ReLineChart>
    </ResponsiveContainer>
  );

  const renderRevenueChart = () => (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={revenueData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="month" stroke="#666" />
        <YAxis stroke="#666" />
        <Tooltip content={<CustomTooltip />} />
        <Legend />
        <Bar dataKey="revenue" name="Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
        <Bar dataKey="profit" name="Profit" fill="#10b981" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );

  const renderTrafficChart = () => (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={trafficData}
          cx="40%"
          cy="50%"
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          labelLine={true}
          outerRadius={70}
          innerRadius={30}
          paddingAngle={4}
          fill="#8884d8"
          dataKey="value"
        >
          {trafficData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
        <Legend layout="vertical" verticalAlign="middle" align="right" iconType="circle" />
      </PieChart>
    </ResponsiveContainer>
  );

  const devices = [
    { name: 'Desktop', value: 12450, icon: Monitor, color: 'bg-blue-500', percentage: '52%' },
    { name: 'Mobile', value: 9870, icon: Smartphone, color: 'bg-green-500', percentage: '41%' },
    { name: 'Tablet', value: 2269, icon: Tablet, color: 'bg-yellow-500', percentage: '7%' }
  ];

  // Pagination
  const totalPages = Math.ceil(campaigns.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentCampaigns = campaigns.slice(startIndex, endIndex);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex">
        {/* Sidebar */}
        <aside className={`fixed lg:relative inset-y-0 left-0 z-50 w-64 bg-gray-900 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 shadow`}>
          <div className="p-6 border-b border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">ET</span>
              </div>
              <div>
                <span className="text-xl font-bold text-white">Analytix Pro</span>
                <p className="text-xs text-gray-400">Emiyer Tilahun</p>
              </div>
            </div>
          </div>

          <nav className="p-4">
            <div className="mb-8">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-3">Navigation</h3>
                  <ul className="space-y-1">
                {menuItems.map(({ id, label, icon: Icon, active }) => (
                  <li key={id}>
                    <button
                      onClick={() => {
                        setActiveTab(id);
                        router.push(`/?tab=${id}`);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${activeTab === id ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}
                    >
                      <Icon size={20} />
                      {label}
                      {active && (
                        <span className="ml-auto w-2 h-2 bg-green-400 rounded-full"></span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 p-4 bg-gray-800 rounded-lg">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <span className="text-white font-bold text-xl">ET</span>
                </div>
                <h4 className="font-semibold text-white">Emiyer Tilahun</h4>
                <p className="text-sm text-gray-400">Marketing Director</p>
                <div className="mt-3 text-xs text-gray-400">
                  <p>Last login: Today, 10:30 AM</p>
                </div>
              </div>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Navbar */}
          <header className="bg-white shadow-sm px-6 py-4 sticky top-0 z-30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
                
                <div className="hidden lg:block relative flex-1 max-w-xl">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search campaigns, reports, or analytics..."
                    className="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button 
                  onClick={handleRefresh}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative group"
                  title="Refresh data"
                >
                  <RefreshCw size={22} className={`text-gray-600 ${isRefreshing ? 'animate-spin' : ''}`} />
                </button>

                <div className="relative">
                  <button onClick={handleToggleNotifications} className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors group">
                    <Bell size={22} className="text-gray-600" />
                    {notifications > 0 && (
                      <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                        {notifications}
                      </span>
                    )}
                  </button>

                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                      <div className="p-3 border-b flex items-center justify-between">
                        <div className="font-medium">Notifications</div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => { setNotifications(0); }} className="text-sm text-gray-600 hover:underline">Mark read</button>
                          <button onClick={() => setShowNotifications(false)} className="text-sm text-gray-600">Close</button>
                        </div>
                      </div>
                      <div className="max-h-64 overflow-auto">
                        {notificationList.length === 0 ? (
                          <div className="p-3 text-sm text-gray-500">No notifications</div>
                        ) : (
                          notificationList.map(n => (
                            <div key={n.id} className="p-3 border-b last:border-b-0">
                              <div className="text-sm text-gray-700">{n.text}</div>
                              <div className="text-xs text-gray-400 mt-1">{n.time}</div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="h-8 w-px bg-gray-200"></div>

                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="text-right hidden md:block">
                    <p className="font-medium text-sm">Emiyer Tilahun</p>
                    <p className="text-xs text-gray-500">Marketing Director</p>
                  </div>
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold shadow-lg">
                      ET
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  <ChevronDown size={20} className="text-gray-500" />
                </div>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="p-6">
            {/* Welcome Header */}
            <div className="mb-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Good morning, Emiyer! 👋</h1>
                  <p className="text-gray-600 mt-2">Here's what's happening with your marketing campaigns today.</p>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={handleExport}
                    className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    <Download size={16} />
                    Export Data
                  </button>
                  <button onClick={handleOpenReportModal} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                    <Plus size={16} />
                    Generate Report
                  </button>
                </div>
              </div>
            </div>

            {/* Tab content */}
            {activeTab === 'overview' && (
              <>
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    const isPositive = stat.change.startsWith('+');
                    return (
                      <div key={index} className="bg-white rounded-2xl shadow p-6 transition-all duration-200 border border-gray-100">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-sm font-medium text-gray-500">{stat.title}</h3>
                          <div className={`p-3 rounded-xl ${stat.bgColor} shadow-sm`}>
                            <Icon size={22} className={stat.textColor} />
                          </div>
                        </div>
                        <div className="mb-2">
                          <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
                        </div>
                        <div className={`flex items-center gap-1 text-sm font-medium px-3 py-1.5 rounded-lg w-fit ${isPositive ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'} border ${isPositive ? 'border-green-100' : 'border-red-100'}`}>
                          {isPositive ? (
                            <TrendingUp size={16} className="text-green-600" />
                          ) : (
                            <TrendingUp size={16} className="text-red-600 rotate-180" />
                          )}
                          <span>{stat.change}</span>
                          <span className="text-gray-500 font-normal">from last month</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                  {/* Main Chart Area */}
                  <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6 border border-gray-100">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                      <div>
                        <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                          <LineChart size={24} className="text-blue-500" />
                          Website Analytics
                        </h2>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <TrendingUp size={16} className="text-green-500" />
                          <span>12.5% increase from last month</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 mt-4 sm:mt-0">
                        <div className="flex bg-gray-100 p-1 rounded-lg">
                          {['Week', 'Month', 'Quarter', 'Year'].map((range) => (
                            <button
                              key={range}
                              onClick={() => setTimeRange(range.toLowerCase())}
                              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${timeRange === range.toLowerCase() ? 'bg-white text-blue-600 shadow' : 'text-gray-600 hover:text-gray-900'}`}
                            >
                              {range}
                            </button>
                          ))}
                        </div>
                        <button 
                          onClick={() => setActiveTab('analytics')}
                          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                        >
                          View Details →
                        </button>
                      </div>
                    </div>

                    <div className="h-80">
                      {renderVisitorChart()}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
                      {devices.map((device, index) => {
                        const Icon = device.icon;
                        return (
                          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                            <div className={`p-2 rounded-lg ${device.color} bg-opacity-10`}>
                              <Icon size={20} className={device.color.replace('bg-', 'text-')} />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-500">{device.name}</p>
                              <div className="flex items-center justify-between">
                                <p className="text-lg font-semibold">{device.value.toLocaleString()}</p>
                                <span className="text-sm font-medium text-gray-700">{device.percentage}</span>
                              </div>
                              <div className="mt-1 w-full bg-gray-200 rounded-full h-1.5">
                                <div 
                                  className={`h-1.5 rounded-full ${device.color}`}
                                  style={{ width: device.percentage }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Traffic Sources & Revenue */}
                  <div className="space-y-6">
                    {/* Traffic Sources */}
                    <div className="bg-white rounded-2xl shadow p-6 border border-gray-100">
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                            <PieChartIcon size={24} className="text-purple-500" />
                            Traffic Sources
                          </h2>
                          <p className="text-sm text-gray-500">Distribution by channel</p>
                        </div>
                        <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                          <TrendingUp size={16} />
                          <span className="font-medium">+8.2%</span>
                        </div>
                      </div>

                      <div className="h-48">
                        {renderTrafficChart()}
                      </div>

                      <div className="space-y-3 mt-6">
                        {trafficData.map((source, index) => (
                          <div key={index} className="flex items-center justify-between group hover:bg-gray-50 p-2 rounded-lg transition-colors">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-3 h-3 rounded-full" 
                                style={{ backgroundColor: source.color }}
                              />
                              <span className="text-sm text-gray-600">{source.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{source.value}%</span>
                              <div className="w-16 bg-gray-200 rounded-full h-1.5">
                                <div 
                                  className="h-1.5 rounded-full"
                                  style={{ 
                                    width: `${source.value}%`,
                                    backgroundColor: source.color
                                  }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Revenue Chart */}
                    <div className="bg-white rounded-2xl shadow p-6 border border-gray-100">
                      <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <DollarSign size={24} className="text-green-500" />
                        Revenue Overview
                      </h2>
                      <div className="h-48">
                        {renderRevenueChart()}
                      </div>
                      <div className="mt-4 text-center">
                        <p className="text-sm text-gray-500">Total Revenue: <span className="font-bold text-gray-900">$85,450</span></p>
                        <p className="text-sm text-gray-500">Monthly Growth: <span className="font-bold text-green-600">+15.2%</span></p>
                      </div>
                    </div>
                  </div>
                </div>

                
              </>
            )}

            {activeTab !== 'overview' && (
              <>
                {activeTab === 'audience' && (
                  <div className="bg-white rounded-2xl shadow p-6 border border-gray-100 mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Audience</h2>
                    <p className="text-sm text-gray-600 mb-4">Audience segmentation and device breakdown.</p>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="bg-white rounded-lg p-4 border">
                        <h3 className="font-medium text-gray-700 mb-3">Traffic Sources</h3>
                        <div className="h-48">{renderTrafficChart()}</div>
                      </div>
                      <div className="bg-white rounded-lg p-4 border">
                        <h3 className="font-medium text-gray-700 mb-3">Device Breakdown</h3>
                        <div className="space-y-3">
                          {devices.map((d, i) => (
                            <div key={i} className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-lg ${d.color} bg-opacity-10 flex items-center justify-center`}></div>
                                <div>
                                  <div className="font-medium">{d.name}</div>
                                  <div className="text-xs text-gray-500">{d.value.toLocaleString()} visitors</div>
                                </div>
                              </div>
                              <div className="text-sm font-medium">{d.percentage}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'campaigns' && (
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 mb-8">
                    <div className="p-6 border-b border-gray-200">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div>
                          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                            <Activity size={24} className="text-blue-500" />
                            Campaign Performance
                          </h2>
                          <p className="text-sm text-gray-500 mt-1">Latest marketing campaign metrics</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {selectedCampaigns.length > 0 && (
                            <button
                              onClick={() => {
                                const count = selectedCampaigns.length;
                                setCampaigns(prev => prev.filter(c => !selectedCampaigns.includes(c.id)));
                                setSelectedCampaigns([]);
                                addNotification(`${count} campaign(s) deleted`);
                              }}
                              className="px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100"
                            >
                              <Trash2 size={16} className="inline mr-2" />
                              Delete Selected ({selectedCampaigns.length})
                            </button>
                          )}
                          <button 
                            onClick={handleNewCampaign}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:opacity-90 shadow flex items-center gap-2"
                          >
                            <Plus size={16} />
                            New Campaign
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="text-left py-4 px-6">
                              <input 
                                type="checkbox" 
                                className="rounded border-gray-300"
                                checked={currentCampaigns.length > 0 && selectedCampaigns.length === currentCampaigns.length}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setSelectedCampaigns(currentCampaigns.map(c => c.id));
                                  } else {
                                    setSelectedCampaigns([]);
                                  }
                                }}
                              />
                            </th>
                            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Campaign</th>
                            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Status</th>
                            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Budget</th>
                            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Spent</th>
                            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Clicks</th>
                            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Conversions</th>
                            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">ROI</th>
                            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentCampaigns.map((campaign) => (
                            <tr key={campaign.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors group">
                              <td className="py-4 px-6">
                                <input 
                                  type="checkbox" 
                                  className="rounded border-gray-300"
                                  checked={selectedCampaigns.includes(campaign.id)}
                                  onChange={() => toggleCampaignSelection(campaign.id)}
                                />
                              </td>
                              <td className="py-4 px-6">
                                <div className="font-medium">{campaign.name}</div>
                                <div className="text-xs text-gray-500">ID: CAMP-{campaign.id.toString().padStart(3, '0')}</div>
                              </td>
                              <td className="py-4 px-6">{getStatusBadge(campaign.status)}</td>
                              <td className="py-4 px-6 font-medium">{campaign.budget}</td>
                              <td className="py-4 px-6">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{campaign.spent}</span>
                                  <div className="w-20 bg-gray-200 rounded-full h-1.5">
                                    <div 
                                      className="h-1.5 rounded-full bg-blue-500"
                                      style={{
                                        width: `${Math.min(100, (parseCurrency(campaign.spent) / Math.max(1, parseCurrency(campaign.budget)) * 100)).toFixed(0)}%`
                                      }}
                                    ></div>
                                  </div>
                                  <span className="text-xs text-gray-500">({Math.min(100, (parseCurrency(campaign.spent) / Math.max(1, parseCurrency(campaign.budget)) * 100)).toFixed(0)}%)</span>
                                </div>
                              </td>
                              <td className="py-4 px-6 font-medium">{campaign.clicks}</td>
                              <td className="py-4 px-6">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{campaign.conversions}</span>
                                  <span className="text-xs text-gray-500">({((campaign.conversions / Math.max(1, parseCount(campaign.clicks))) * 100).toFixed(1)}%)</span>
                                </div>
                              </td>
                              <td className="py-4 px-6">
                                <div className="flex items-center gap-2">
                                  <span className={`font-medium ${parseFloat(campaign.roi) > 20 ? 'text-green-600' : 'text-yellow-600'}`}>{campaign.roi}</span>
                                  <TrendingUp size={16} className={parseFloat(campaign.roi) > 20 ? 'text-green-500' : 'text-yellow-500'} />
                                </div>
                              </td>
                              <td className="py-4 px-6">
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button onClick={() => handleCampaignAction(campaign.id, 'view')} className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors" title="View details"><Eye size={16} /></button>
                                  <button onClick={() => handleCampaignAction(campaign.id, 'edit')} className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition-colors" title="Edit campaign"><Edit size={16} /></button>
                                  <button onClick={() => handleCampaignAction(campaign.id, 'more')} className="p-2 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors" title="More options"><MoreVertical size={16} /></button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="p-6 border-t border-gray-200 bg-gray-50">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="text-sm text-gray-500">Showing <span className="font-medium">{startIndex + 1}-{Math.min(endIndex, campaigns.length)}</span> of <span className="font-medium">{campaigns.length}</span> campaigns
                          {selectedCampaigns.length > 0 && (<span className="ml-4 text-blue-600 font-medium">{selectedCampaigns.length} campaign(s) selected</span>)}
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"><ChevronLeft size={16} /></button>
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                              let pageNum;
                              if (totalPages <= 5) { pageNum = i + 1; } else if (currentPage <= 3) { pageNum = i + 1; } else if (currentPage >= totalPages - 2) { pageNum = totalPages - 4 + i; } else { pageNum = currentPage - 2 + i; }
                              return (<button key={pageNum} onClick={() => handlePageChange(pageNum)} className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${currentPage === pageNum ? 'bg-blue-500 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>{pageNum}</button>);
                            })}
                            <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"><ChevronRight size={16} /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'analytics' && (
                  <div className="bg-white rounded-2xl shadow p-6 border border-gray-100 mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Analytics</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 h-80 bg-white p-4 border rounded-lg">{renderVisitorChart()}</div>
                      <div className="space-y-6">
                        <div className="h-40 bg-white p-4 border rounded-lg">{renderConversionChart()}</div>
                        <div className="h-40 bg-white p-4 border rounded-lg">{renderRevenueChart()}</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'reports' && (
                  <div className="bg-white rounded-2xl shadow p-6 border border-gray-100 mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Reports</h2>
                    <p className="text-sm text-gray-600 mb-4">Generated exports and reports.</p>
                    <div className="mb-4">
                      <button onClick={handleExport} className="px-4 py-2 border rounded-md mr-2">Export Data</button>
                      <button onClick={() => { setActiveTab('reports'); router.push('/?tab=reports&modal=generate'); setReportModalOpen(true); }} className="px-4 py-2 bg-blue-600 text-white rounded-md">Generate Report</button>
                    </div>
                    <div>
                      {reports.length === 0 ? (
                        <p className="text-sm text-gray-500">No reports yet. Generate or export to see them here.</p>
                      ) : (
                        <ul className="space-y-2">
                          {reports.map((r) => (
                            <li key={r.id} className="flex items-center justify-between p-3 border rounded-md">
                              <div>
                                <div className="font-medium">{r.name}</div>
                                <div className="text-xs text-gray-500">{new Date(r.date).toLocaleString()}</div>
                              </div>
                              <div className="flex items-center gap-2">
                                <button onClick={() => {
                                  const blob = new Blob([JSON.stringify(r.data, null, 2)], { type: 'application/json' });
                                  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `${r.name}.json`; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
                                }} className="px-3 py-1 border rounded">Download</button>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'automation' && (
                  <div className="bg-white rounded-2xl shadow p-6 border border-gray-100 mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Automation</h2>
                    <p className="text-sm text-gray-600 mb-4">Create automation rules to trigger actions.</p>
                    <AutomationForm onCreate={(rule:any) => setAutomationRules(prev=>[rule,...prev])} />
                    <div className="mt-4">
                      {automationRules.length === 0 ? <p className="text-sm text-gray-500">No automation rules yet.</p> : (
                        <ul className="space-y-2">
                          {automationRules.map((r, i) => (
                            <li key={i} className="p-3 border rounded flex items-center justify-between">
                              <div>
                                <div className="font-medium">{r.name}</div>
                                <div className="text-xs text-gray-500">{r.trigger}</div>
                              </div>
                              <div className="flex items-center gap-2">
                                <button onClick={() => handleEditAutomation(i)} className="px-3 py-1 border rounded text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2"><Edit size={14} />Edit</button>
                                <button onClick={() => handleDeleteAutomation(i)} className="px-3 py-1 border rounded text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"><Trash2 size={14} />Delete</button>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Footer */}
            {/* Report Modal */}
            {reportModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Generate Report</h3>
                    <button onClick={handleCloseReportModal} className="text-gray-500 hover:text-gray-700">Close</button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-gray-600">Range</label>
                      <select value={reportRange} onChange={(e) => setReportRange(e.target.value)} className="w-full mt-2 border rounded-md px-3 py-2">
                        <option value="week">Last week</option>
                        <option value="month">Last month</option>
                        <option value="quarter">Last quarter</option>
                        <option value="year">Last year</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Format</label>
                      <select value={reportFormat} onChange={(e) => setReportFormat(e.target.value)} className="w-full mt-2 border rounded-md px-3 py-2">
                        <option value="pdf">PDF (placeholder - downloads JSON)</option>
                        <option value="csv">CSV (placeholder - downloads JSON)</option>
                        <option value="json">JSON</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={handleCloseReportModal} className="px-4 py-2 rounded-md border">Cancel</button>
                      <button onClick={handleGenerateReport} className="px-4 py-2 rounded-md bg-blue-600 text-white">Generate</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {editModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Edit Automation Rule</h3>
                    <button onClick={() => setEditModalOpen(false)} className="text-gray-500 hover:text-gray-700">Close</button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-gray-600">Rule name</label>
                      <input value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full mt-2 border rounded-md px-3 py-2" />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Trigger</label>
                      <input value={editTrigger} onChange={(e) => setEditTrigger(e.target.value)} className="w-full mt-2 border rounded-md px-3 py-2" />
                    </div>
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={() => setEditModalOpen(false)} className="px-4 py-2 rounded-md border">Cancel</button>
                      <button onClick={handleSaveEdit} className="px-4 py-2 rounded-md bg-blue-600 text-white">Save</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <footer className="mt-8 pt-8 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Analytix Pro</h3>
                  <p className="text-sm text-gray-600">Professional marketing analytics dashboard for data-driven decisions.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
                  <ul className="quick-links space-y-2 text-sm text-gray-600">
                    <li>
                      <Link href="/docs" className="hover:text-blue-600 transition-colors" aria-label="Open documentation">Documentation</Link>
                    </li>
                    <li>
                      <Link href="/support" className="hover:text-blue-600 transition-colors" aria-label="Open support center">Support Center</Link>
                    </li>
                    <li>
                      <Link href="/api" className="hover:text-blue-600 transition-colors" aria-label="Open API reference">API Reference</Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">System Status</h3>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-gray-600">All systems operational</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Last refresh: {format(lastRefresh, 'PP p')}</p>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
                <p>© {new Date().getFullYear()} Analytix Marketing Dashboard. All rights reserved. | User: {currentUser}</p>
                <p className="mt-1">Data updates in real-time • Version {APP_VERSION}</p>
              </div>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}