import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Phone,
  Calendar,
  Activity,
  TrendingUp,
  Edit2,
  Trash2,
  DollarSign,
  CreditCard,
  FileText,
  Download,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { Tabs } from '../../components/ui/Tabs';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { traineesService } from '../../services/trainees';
import { invoicesService } from '../../services/invoices';
import { Trainee } from '../../types';
import { formatDate, formatCurrency } from '../../utils/format';
import toast from 'react-hot-toast';

export const TraineeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [trainee, setTrainee] = useState<Trainee | null>(null);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchTraineeData();
    }
  }, [id]);

  const fetchTraineeData = async () => {
    try {
      setLoading(true);
      const [traineeRes, invoicesRes] = await Promise.all([
        traineesService.getById(id!),
        invoicesService.getAll({ trainee: id }),
      ]);
      setTrainee(traineeRes.data);
      setInvoices(invoicesRes.data);
    } catch (error) {
      toast.error('Failed to load trainee details');
      navigate('/trainees');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this trainee?')) return;

    try {
      await traineesService.delete(id!);
      toast.success('Trainee deleted successfully');
      navigate('/trainees');
    } catch (error) {
      toast.error('Failed to delete trainee');
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!trainee) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Trainee not found</p>
      </div>
    );
  }

  const tabs = [
    {
      key: 'overview',
      label: 'Overview',
      content: <OverviewTab trainee={trainee} />,
    },
    {
      key: 'performance',
      label: 'Performance',
      content: <PerformanceTab trainee={trainee} />,
    },
    {
      key: 'timeline',
      label: 'Timeline',
      content: <TimelineTab traineeId={id!} />,
    },
    {
      key: 'billing',
      label: 'Billing',
      content: <BillingTab trainee={trainee} invoices={invoices} />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/trainees')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{trainee.name}</h1>
            <div className="flex items-center gap-3 mt-2">
              <Badge variant={trainee.status === 'active' ? 'success' : 'secondary'}>
                {trainee.status}
              </Badge>
              <span className="text-sm text-gray-600">{trainee.sport}</span>
              <span className="text-sm text-gray-600">•</span>
              <span className="text-sm text-gray-600">Joined {formatDate(trainee.joiningDate)}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate(`/trainees/${id}/edit`)}>
            <Edit2 className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <Button variant="outline" size="sm" onClick={handleDelete} className="text-error border-error">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Contact & Plan Info Card */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium text-gray-900">{trainee.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Phone</p>
              <p className="font-medium text-gray-900">{trainee.phone || 'Not provided'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Plan</p>
              <p className="font-medium text-gray-900">{trainee.plan || 'No plan'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Joining Date</p>
              <p className="font-medium text-gray-900">{formatDate(trainee.joiningDate)}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs tabs={tabs} />
    </div>
  );
};

const OverviewTab: React.FC<{ trainee: Trainee }> = ({ trainee }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Info */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-500">Sport</label>
              <p className="text-gray-900 mt-1">{trainee.sport}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Age Bracket</label>
              <p className="text-gray-900 mt-1">{trainee.ageBracket || 'Not specified'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Status</label>
              <div className="mt-1">
                <Badge variant={trainee.status === 'active' ? 'success' : 'secondary'}>
                  {trainee.status}
                </Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Plan Details */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Plan Details</h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-500">Current Plan</label>
              <p className="text-gray-900 mt-1">{trainee.plan || 'No plan assigned'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Monthly Fee</label>
              <p className="text-gray-900 mt-1">{formatCurrency(trainee.monthlyFee || 0)}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Assigned Trainer</label>
              <p className="text-gray-900 mt-1">
                {typeof trainee.assignedTrainer === 'object'
                  ? trainee.assignedTrainer?.name
                  : 'Not assigned'}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Notes */}
      {trainee.notes && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Notes</h3>
          <p className="text-gray-700">{trainee.notes}</p>
        </Card>
      )}
    </div>
  );
};

const PerformanceTab: React.FC<{ trainee: Trainee }> = () => {
  // Mock performance data
  const attendanceData = [
    { week: 'Week 1', attendance: 95 },
    { week: 'Week 2', attendance: 88 },
    { week: 'Week 3', attendance: 92 },
    { week: 'Week 4', attendance: 90 },
  ];

  const progressScore = 85;

  return (
    <div className="space-y-6">
      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Progress Score</h3>
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div className="flex items-center justify-center">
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
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - progressScore / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-primary">{progressScore}</span>
              </div>
            </div>
          </div>
          <p className="text-center text-sm text-gray-600 mt-4">
            Overall performance score based on attendance and milestones
          </p>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="week" stroke="#6B7280" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="attendance"
                stroke="#004D40"
                strokeWidth={3}
                dot={{ fill: '#004D40', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Milestones */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Milestones</h3>
        <div className="space-y-3">
          {[
            { title: 'Completed 50 sessions', date: '2025-01-15', type: 'success' },
            { title: 'Improved technique by 20%', date: '2025-01-10', type: 'success' },
            { title: 'Achieved personal best', date: '2024-12-28', type: 'success' },
          ].map((milestone, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-gray-900">{milestone.title}</p>
                  <p className="text-xs text-gray-600">{formatDate(milestone.date)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

const TimelineTab: React.FC<{ traineeId: string }> = () => {
  const activities = [
    {
      id: '1',
      type: 'session',
      description: 'Completed swimming training session',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '2',
      type: 'payment',
      description: 'Payment received for January',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '3',
      type: 'plan',
      description: 'Upgraded to Premium plan',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '4',
      type: 'note',
      description: 'Admin note added: Showing great improvement',
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Activity Timeline</h3>
      <div className="space-y-6">
        {activities.map((activity, idx) => (
          <div key={activity.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary" />
              </div>
              {idx < activities.length - 1 && <div className="w-px h-full bg-gray-200 mt-2" />}
            </div>
            <div className="flex-1 pb-6">
              <p className="text-sm font-medium text-gray-900">{activity.description}</p>
              <p className="text-xs text-gray-500 mt-1">{formatDate(activity.timestamp)}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

const BillingTab: React.FC<{ trainee: Trainee; invoices: any[] }> = ({ trainee, invoices }) => {
  return (
    <div className="space-y-6">
      {/* Payment Status Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Monthly Fee</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(trainee.monthlyFee || 0)}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Invoices</p>
              <p className="text-2xl font-bold text-gray-900">{invoices.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">
                {invoices.filter((i) => i.status === 'pending' || i.status === 'overdue').length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Invoice History */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Invoice History</h3>
          <Button size="sm" onClick={() => window.location.href = '/billing/collect-payment'}>
            <DollarSign className="w-4 h-4 mr-2" />
            Collect Payment
          </Button>
        </div>
        {invoices.length > 0 ? (
          <div className="space-y-3">
            {invoices.slice(0, 5).map((invoice) => (
              <div
                key={invoice.id || invoice._id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">
                    Invoice #{invoice.invoiceNumber || (invoice.id || invoice._id || '').substring(0, 8)}
                  </p>
                  <p className="text-sm text-gray-600">
                    Due: {formatDate(invoice.dueDate)}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{formatCurrency(invoice.amount)}</p>
                  </div>
                  <Badge variant={invoice.status === 'paid' ? 'success' : invoice.status === 'overdue' ? 'error' : 'warning'}>
                    {invoice.status}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-8">No invoices found</p>
        )}
      </Card>
    </div>
  );
};
