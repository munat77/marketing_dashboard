export const statCards = [
  {
    id: 1,
    title: 'Total Visitors',
    value: '24,589',
    change: 12.5,
    isPositive: true,
    icon: 'Users',
    color: 'indigo',
  },
  {
    id: 2,
    title: 'Conversion Rate',
    value: '3.42%',
    change: 5.2,
    isPositive: true,
    icon: 'TrendingUp',
    color: 'green',
  },
  {
    id: 3,
    title: 'Avg. Session',
    value: '4m 32s',
    change: -2.1,
    isPositive: false,
    icon: 'Clock',
    color: 'yellow',
  },
  {
    id: 4,
    title: 'Bounce Rate',
    value: '28.4%',
    change: -8.7,
    isPositive: false,
    icon: 'Activity',
    color: 'red',
  },
];

export const visitorsData = [
  { month: 'Jan', desktop: 4000, mobile: 2400, tablet: 1200 },
  { month: 'Feb', desktop: 3000, mobile: 1398, tablet: 900 },
  { month: 'Mar', desktop: 2000, mobile: 9800, tablet: 800 },
  { month: 'Apr', desktop: 2780, mobile: 3908, tablet: 1100 },
  { month: 'May', desktop: 1890, mobile: 4800, tablet: 700 },
  { month: 'Jun', desktop: 2390, mobile: 3800, tablet: 950 },
  { month: 'Jul', desktop: 3490, mobile: 4300, tablet: 1300 },
];

export const campaignData = [
  { name: 'Social Media', value: 35, fill: '#818cf8' },
  { name: 'Email', value: 25, fill: '#4ade80' },
  { name: 'Search Ads', value: 20, fill: '#fbbf24' },
  { name: 'Direct', value: 15, fill: '#f87171' },
  { name: 'Referral', value: 5, fill: '#60a5fa' },
];

export const tableData = [
  {
    id: 1,
    campaign: 'Summer Sale 2024',
    status: 'active',
    budget: '$5,000',
    spent: '$3,450',
    clicks: '12.4K',
    conversions: 245,
    roi: '28.5%',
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
  },
];

export const menuItems = [
  {
    title: 'Main',
    items: [
      { icon: 'LayoutDashboard', label: 'Dashboard', active: true },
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