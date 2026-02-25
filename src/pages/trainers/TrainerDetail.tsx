import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Phone,
  Calendar,
  Users,
  TrendingUp,
  Activity,
  Edit2,
  Trash2,
  CheckCircle,
  Clock,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { Tabs } from '../../components/ui/Tabs';
import { trainersService } from '../../services/trainers';
import { traineesService } from '../../services/trainees';
import { Trainer, Trainee } from '../../types';
import { formatDate } from '../../utils/format';
import toast from 'react-hot-toast';

export const TrainerDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [trainer, setTrainer] = useState<Trainer | null>(null);
  const [assignedTrainees, setAssignedTrainees] = useState<Trainee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchTrainerData();
    }
  }, [id]);

  const fetchTrainerData = async () => {
    try {
      setLoading(true);
      const [trainerRes, traineesRes] = await Promise.all([
        trainersService.getById(id!),
        traineesService.getAll({ assignedTrainer: id, limit: 100 }),
      ]);
      setTrainer(trainerRes.data);
      setAssignedTrainees(traineesRes.data);
    } catch (error) {
      toast.error('Failed to load trainer details');
      navigate('/trainers');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this trainer?')) return;

    try {
      await trainersService.delete(id!);
      toast.success('Trainer deleted successfully');
      navigate('/trainers');
    } catch (error) {
      toast.error('Failed to delete trainer');
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!trainer) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Trainer not found</p>
      </div>
    );
  }

  const tabs = [
    {
      key: 'overview',
      label: 'Overview',
      content: <OverviewTab trainer={trainer} assignedTrainees={assignedTrainees} />,
    },
    {
      key: 'performance',
      label: 'Performance',
      content: <PerformanceTab trainer={trainer} assignedTrainees={assignedTrainees} />,
    },
    {
      key: 'timeline',
      label: 'Timeline',
      content: <TimelineTab trainerId={id!} />,
    },
    {
      key: 'tasks',
      label: 'Tasks',
      content: <TasksTab trainerId={id!} />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/trainers')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{trainer.name}</h1>
            <div className="flex items-center gap-3 mt-2">
              <Badge variant={trainer.status === 'active' ? 'success' : 'secondary'}>
                {trainer.status}
              </Badge>
              <span className="text-sm text-gray-600">Joined {formatDate(trainer.joiningDate)}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate(`/trainers/${id}/edit`)}>
            <Edit2 className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <Button variant="outline" size="sm" onClick={handleDelete} className="text-error border-error">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Contact Info Card */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium text-gray-900">{trainer.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Phone</p>
              <p className="font-medium text-gray-900">{trainer.phone || 'Not provided'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Joining Date</p>
              <p className="font-medium text-gray-900">{formatDate(trainer.joiningDate)}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs tabs={tabs} />
    </div>
  );
};

const OverviewTab: React.FC<{ trainer: Trainer; assignedTrainees: Trainee[] }> = ({
  trainer,
  assignedTrainees,
}) => {
  return (
    <div className="space-y-6">
      {/* Specializations */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Specializations</h3>
        <div className="flex flex-wrap gap-2">
          {trainer.specialization?.map((spec, idx) => (
            <Badge key={idx} variant="primary">
              {spec}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Assigned Trainees */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Assigned Trainees ({assignedTrainees.length})
        </h3>
        {assignedTrainees.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assignedTrainees.map((trainee) => (
              <div
                key={trainee._id}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => window.location.href = `/trainees/${trainee._id}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{trainee.name}</p>
                    <p className="text-sm text-gray-600">{trainee.sport}</p>
                  </div>
                  <Badge variant={trainee.status === 'active' ? 'success' : 'secondary'}>
                    {trainee.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No trainees assigned</p>
        )}
      </Card>

      {/* Notes */}
      {trainer.notes && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Notes</h3>
          <p className="text-gray-700">{trainer.notes}</p>
        </Card>
      )}
    </div>
  );
};

const PerformanceTab: React.FC<{ trainer: Trainer; assignedTrainees: Trainee[] }> = ({
  assignedTrainees,
}) => {
  const sessionsConducted = 156 + Math.floor(Math.random() * 50);
  const avgProgress = 78 + Math.floor(Math.random() * 15);
  const activeTrainees = assignedTrainees.filter((t) => t.status === 'active').length;

  return (
    <div className="space-y-6">
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Assigned Trainees</p>
              <p className="text-2xl font-bold text-gray-900">{assignedTrainees.length}</p>
              <p className="text-xs text-green-600">{activeTrainees} active</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Sessions Conducted</p>
              <p className="text-2xl font-bold text-gray-900">{sessionsConducted}</p>
              <p className="text-xs text-gray-500">This year</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Trainee Progress</p>
              <p className="text-2xl font-bold text-gray-900">{avgProgress}%</p>
              <p className="text-xs text-green-600">+5% from last month</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Performance Bars */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">Trainee Retention Rate</span>
              <span className="text-sm font-semibold text-gray-900">92%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '92%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">Session Attendance</span>
              <span className="text-sm font-semibold text-gray-900">88%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '88%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-600">Overall Rating</span>
              <span className="text-sm font-semibold text-gray-900">4.8/5.0</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-amber-500 h-2 rounded-full" style={{ width: '96%' }} />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

const TimelineTab: React.FC<{ trainerId: string }> = () => {
  const activities = [
    {
      id: '1',
      type: 'session',
      description: 'Conducted swimming session with Rohan Mehta',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '2',
      type: 'assignment',
      description: 'New trainee Meera Krishnan assigned',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '3',
      type: 'task',
      description: 'Completed task: Update training plan for Q1',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '4',
      type: 'session',
      description: 'Group training session completed',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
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

const TasksTab: React.FC<{ trainerId: string }> = () => {
  const tasks = [
    {
      id: '1',
      title: 'Update training plans for Q2',
      description: 'Review and update all individual training plans',
      priority: 'high',
      status: 'in_progress',
      dueDate: '2025-02-15',
    },
    {
      id: '2',
      title: 'Prepare monthly report',
      description: 'Submit monthly trainee progress report',
      priority: 'medium',
      status: 'pending',
      dueDate: '2025-02-05',
    },
    {
      id: '3',
      title: 'Equipment maintenance check',
      description: 'Inspect and report equipment condition',
      priority: 'low',
      status: 'completed',
      dueDate: '2025-01-25',
    },
  ];

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      high: 'error',
      medium: 'warning',
      low: 'secondary',
    };
    return colors[priority] || 'secondary';
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      completed: 'success',
      in_progress: 'primary',
      pending: 'secondary',
    };
    return colors[status] || 'secondary';
  };

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <Card key={task.id}>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h4 className="font-semibold text-gray-900">{task.title}</h4>
                <Badge variant={getPriorityColor(task.priority) as any} size="sm">
                  {task.priority}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mb-3">{task.description}</p>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  {task.status === 'completed' ? (
                    <CheckCircle className="w-3 h-3" />
                  ) : (
                    <Clock className="w-3 h-3" />
                  )}
                  Due: {formatDate(task.dueDate)}
                </span>
              </div>
            </div>
            <Badge variant={getStatusColor(task.status) as any}>
              {task.status.replace('_', ' ')}
            </Badge>
          </div>
        </Card>
      ))}
    </div>
  );
};
