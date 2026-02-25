import React, { useEffect, useState } from 'react';
import {
  Users,
  GraduationCap,
  TrendingUp,
  DollarSign,
  Calendar,
  CheckCircle,
  Activity,
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { formatCurrency, formatDate } from '../../utils/format';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface DashboardData {
  activeTrainees: number;
  activeTrainers: number;
  revenueThisMonth: number;
  outstanding: number;
  onTimePaymentRate: number;
  sessionsThisMonth: number;
  healthScore: number;
  revenueByMonth: { month: string; revenue: number; collected: number }[];
  sessionsByWeek: { week: string; sessions: number }[];
  recentActivity: {
    id: string;
    type: string;
    description: string;
    timestamp: string;
    user: string;
  }[];
}

export const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    // Mock data based on seeded database
    const mockData: DashboardData = {
      activeTrainees: 19, // 20 total - 1 inactive (Lakshmi Menon)
      activeTrainers: 7, // 8 total - 1 inactive (Arjun Menon)
      revenueThisMonth: 112000,
      outstanding: 15930, // Sum of overdue invoices
      onTimePaymentRate: 85,
      sessionsThisMonth: 156,
      healthScore: 87,
      revenueByMonth: [
        { month: 'Aug', revenue: 98000, collected: 89500 },
        { month: 'Sep', revenue: 105200, collected: 94200 },
        { month: 'Oct', revenue: 105950, collected: 98750 },
        { month: 'Nov', revenue: 107800, collected: 102300 },
        { month: 'Dec', revenue: 118300, collected: 108500 },
        { month: 'Jan', revenue: 127930, collected: 112000 },
      ],
      sessionsByWeek: [
        { week: 'Week 1', sessions: 42 },
        { week: 'Week 2', sessions: 38 },
        { week: 'Week 3', sessions: 45 },
        { week: 'Week 4', sessions: 31 },
      ],
      recentActivity: [
        {
          id: '1',
          type: 'payment',
          description: 'Payment received from Aditya Verma - ₹9,440',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          user: 'admin@smartanelite.com',
        },
        {
          id: '2',
          type: 'trainee',
          description: 'New trainee registered: Shreya Agarwal',
          timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          user: 'admin@smartanelite.com',
        },
        {
          id: '3',
          type: 'invoice',
          description: 'Invoice INV-2025-0010 sent to Dev Patel',
          timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
          user: 'admin@smartanelite.com',
        },
        {
          id: '4',
          type: 'assignment',
          description: 'Meera Krishnan assigned to trainer Kavitha Nair',
          timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
          user: 'admin@smartanelite.com',
        },
        {
          id: '5',
          type: 'payment',
          description: 'Payment received from Vivek Nair - ₹9,440',
          timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          user: 'admin@smartanelite.com',
        },
        {
          id: '6',
          type: 'session',
          description: 'Training session completed: Rohan Mehta (Swimming)',
          timestamp: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
          user: 'trainer_004',
        },
        {
          id: '7',
          type: 'invoice',
          description: 'Invoice INV-2025-0002 marked as overdue',
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          user: 'system',
        },
        {
          id: '8',
          type: 'trainee',
          description: 'Trainee status updated: Lakshmi Menon - Inactive',
          timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          user: 'admin@smartanelite.com',
        },
      ],
    };

    setTimeout(() => {
      setData(mockData);
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!data) return null;

  const traineeToTrainerRatio = Math.round((data.activeTrainees / data.activeTrainers) * 10) / 10;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's your academy overview.</p>
      </div>

      {/* Academy Health Score */}
      <Card className="bg-gradient-to-br from-primary-50/30 to-white border-primary/20">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Academy Health Score</h3>
            <p className="text-sm text-gray-600">Overall performance indicator</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative w-32 h-32">
              <svg className="transform -rotate-90 w-32 h-32">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#E5E7EB"
                  strokeWidth="10"
                  fill="none"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="#004D40"
                  strokeWidth="10"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - data.healthScore / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-primary">{data.healthScore}</span>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <div className="mb-1">
                <span className="text-green-600 font-semibold">Excellent</span> health
              </div>
              <div className="text-xs">Based on attendance, revenue, and engagement</div>
            </div>
          </div>
        </div>
      </Card>

      {/* KPI Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Active Trainees"
          value={data.activeTrainees.toString()}
          icon={<GraduationCap className="w-6 h-6" />}
          color="primary"
        />
        <KPICard
          title="Active Trainers"
          value={data.activeTrainers.toString()}
          icon={<Users className="w-6 h-6" />}
          color="primary"
        />
        <KPICard
          title="Trainee:Trainer Ratio"
          value={`${traineeToTrainerRatio}:1`}
          icon={<Activity className="w-6 h-6" />}
          color="info"
        />
        <KPICard
          title="Revenue This Month"
          value={formatCurrency(data.revenueThisMonth)}
          icon={<DollarSign className="w-6 h-6" />}
          color="success"
        />
        <KPICard
          title="Outstanding"
          value={formatCurrency(data.outstanding)}
          icon={<TrendingUp className="w-6 h-6" />}
          color="warning"
        />
        <KPICard
          title="On-time Payment"
          value={`${data.onTimePaymentRate}%`}
          icon={<CheckCircle className="w-6 h-6" />}
          color="success"
        />
        <KPICard
          title="Sessions This Month"
          value={data.sessionsThisMonth.toString()}
          icon={<Calendar className="w-6 h-6" />}
          color="info"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenue Trend (Last 6 Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.revenueByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Legend />
              <Bar dataKey="revenue" fill="#004D40" name="Invoiced" radius={[8, 8, 0, 0]} />
              <Bar dataKey="collected" fill="#00897B" name="Collected" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Attendance Trend */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Sessions Per Week (This Month)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.sessionsByWeek}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="week" stroke="#6B7280" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Line
                type="monotone"
                dataKey="sessions"
                stroke="#004D40"
                strokeWidth={3}
                dot={{ fill: '#004D40', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Activity Feed */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {data.recentActivity.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className={`w-2 h-2 mt-2 rounded-full ${getActivityColor(activity.type)}`} />
              <div className="flex-1">
                <p className="text-sm text-gray-900">{activity.description}</p>
                <p className="text-xs text-gray-500 mt-1">{formatRelativeTime(activity.timestamp)}</p>
              </div>
              <span className="text-xs text-gray-400">{activity.user}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

const KPICard: React.FC<{
  title: string;
  value: string;
  icon: React.ReactNode;
  color: 'primary' | 'success' | 'warning' | 'info';
}> = ({ title, value, icon, color }) => {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-green-100 text-green-600',
    warning: 'bg-amber-100 text-amber-600',
    info: 'bg-blue-100 text-blue-600',
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>{icon}</div>
      </div>
    </Card>
  );
};

function getActivityColor(type: string): string {
  const colors: Record<string, string> = {
    payment: 'bg-green-500',
    invoice: 'bg-blue-500',
    trainee: 'bg-purple-500',
    trainer: 'bg-orange-500',
    assignment: 'bg-teal-500',
    session: 'bg-indigo-500',
  };
  return colors[type] || 'bg-gray-500';
}

function formatRelativeTime(timestamp: string): string {
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `${diffMins} minutes ago`;
  if (diffHours < 24) return `${diffHours} hours ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return formatDate(timestamp);
}
