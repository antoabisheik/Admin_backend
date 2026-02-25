import React, { useEffect, useState } from 'react';
import {
  Camera as CameraIcon,
  Wifi,
  WifiOff,
  AlertTriangle,
  CheckCircle,
  XCircle,
  MapPin,
  Video,
  Plus,
  Clock,
  Activity,
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { Camera, Zone, SupportTicket, SupportTicketFormData } from '../../types';
import toast from 'react-hot-toast';

export const SystemHealth: React.FC = () => {
  const [cameras, setCameras] = useState<Camera[]>([]);
  const [zones, setZones] = useState<Zone[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [ticketFormData, setTicketFormData] = useState<SupportTicketFormData>({
    title: '',
    description: '',
    priority: 'medium',
    category: 'camera',
  });

  useEffect(() => {
    fetchSystemHealth();
  }, []);

  const fetchSystemHealth = async () => {
    try {
      setLoading(true);
      // Simulate API call with mock data
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock Cameras
      const mockCameras: Camera[] = [
        {
          _id: '1',
          name: 'Main Entrance Camera',
          location: 'Building A - Front Entrance',
          zone: 'Entry Points',
          status: 'online',
          streamUrl: 'rtsp://camera1.smartan.local',
          lastOnline: new Date().toISOString(),
          uptime: 99.8,
          resolution: '1920x1080',
          fps: 30,
        },
        {
          _id: '2',
          name: 'Gym Floor Camera 1',
          location: 'Main Gym - North Corner',
          zone: 'Training Areas',
          status: 'online',
          streamUrl: 'rtsp://camera2.smartan.local',
          lastOnline: new Date().toISOString(),
          uptime: 98.5,
          resolution: '1920x1080',
          fps: 25,
        },
        {
          _id: '3',
          name: 'Gym Floor Camera 2',
          location: 'Main Gym - South Corner',
          zone: 'Training Areas',
          status: 'offline',
          streamUrl: 'rtsp://camera3.smartan.local',
          lastOnline: new Date(Date.now() - 3600000).toISOString(),
          uptime: 85.2,
          resolution: '1920x1080',
          fps: 0,
          issues: ['Connection timeout', 'Last seen 1 hour ago'],
        },
        {
          _id: '4',
          name: 'Reception Area Camera',
          location: 'Reception Desk',
          zone: 'Entry Points',
          status: 'online',
          streamUrl: 'rtsp://camera4.smartan.local',
          lastOnline: new Date().toISOString(),
          uptime: 99.9,
          resolution: '1280x720',
          fps: 30,
        },
        {
          _id: '5',
          name: 'Parking Lot Camera',
          location: 'Outdoor Parking - North',
          zone: 'Outdoor',
          status: 'error',
          streamUrl: 'rtsp://camera5.smartan.local',
          lastOnline: new Date(Date.now() - 7200000).toISOString(),
          uptime: 72.1,
          resolution: '1920x1080',
          fps: 15,
          issues: ['Low frame rate detected', 'Network instability'],
        },
        {
          _id: '6',
          name: 'Yoga Studio Camera',
          location: 'Yoga Studio - Center',
          zone: 'Training Areas',
          status: 'online',
          streamUrl: 'rtsp://camera6.smartan.local',
          lastOnline: new Date().toISOString(),
          uptime: 97.3,
          resolution: '1920x1080',
          fps: 30,
        },
      ];

      // Mock Zones
      const mockZones: Zone[] = [
        {
          _id: '1',
          name: 'Entry Points',
          camerasCount: 2,
          coveragePercentage: 100,
          status: 'full',
        },
        {
          _id: '2',
          name: 'Training Areas',
          camerasCount: 3,
          coveragePercentage: 75,
          status: 'partial',
          gaps: ['South-East blind spot', 'Equipment storage area'],
        },
        {
          _id: '3',
          name: 'Outdoor',
          camerasCount: 1,
          coveragePercentage: 50,
          status: 'partial',
          gaps: ['South parking lot', 'Bike storage area'],
        },
        {
          _id: '4',
          name: 'Locker Rooms',
          camerasCount: 0,
          coveragePercentage: 0,
          status: 'none',
          gaps: ['Entire zone uncovered due to privacy regulations'],
        },
      ];

      // Mock Support Tickets
      const mockTickets: SupportTicket[] = [
        {
          _id: '1',
          ticketNumber: 'SUPP-1001',
          title: 'Gym Floor Camera 2 Offline',
          description: 'Camera stopped streaming around 9:00 AM today',
          priority: 'high',
          status: 'in_progress',
          category: 'camera',
          createdBy: 'admin@smartanelite.com',
          assignedTo: 'IT Support Team',
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          updatedAt: new Date(Date.now() - 1800000).toISOString(),
        },
        {
          _id: '2',
          ticketNumber: 'SUPP-1002',
          title: 'Parking Lot Camera Low FPS',
          description: 'Frame rate dropping to 10-15 FPS during peak hours',
          priority: 'medium',
          status: 'open',
          category: 'camera',
          createdBy: 'admin@smartanelite.com',
          createdAt: new Date(Date.now() - 7200000).toISOString(),
          updatedAt: new Date(Date.now() - 7200000).toISOString(),
        },
        {
          _id: '3',
          ticketNumber: 'SUPP-1000',
          title: 'Network Switch Upgrade Completed',
          description: 'Successfully upgraded network switch in server room',
          priority: 'low',
          status: 'resolved',
          category: 'network',
          createdBy: 'admin@smartanelite.com',
          assignedTo: 'IT Support Team',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          updatedAt: new Date(Date.now() - 3600000).toISOString(),
          resolvedAt: new Date(Date.now() - 3600000).toISOString(),
          resolution: 'Replaced old switch with new Cisco Catalyst model',
        },
      ];

      setCameras(mockCameras);
      setZones(mockZones);
      setTickets(mockTickets);
    } catch (error) {
      toast.error('Failed to load system health data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // In real implementation, call API
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Support ticket created successfully');
      setIsTicketModalOpen(false);
      setTicketFormData({
        title: '',
        description: '',
        priority: 'medium',
        category: 'camera',
      });
      fetchSystemHealth();
    } catch (error) {
      toast.error('Failed to create support ticket');
    }
  };

  const getStatusIcon = (status: Camera['status']) => {
    switch (status) {
      case 'online':
        return <Wifi className="w-5 h-5 text-green-600" />;
      case 'offline':
        return <WifiOff className="w-5 h-5 text-red-600" />;
      case 'error':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getStatusBadgeVariant = (status: Camera['status']) => {
    switch (status) {
      case 'online':
        return 'success';
      case 'offline':
        return 'error';
      case 'error':
        return 'warning';
    }
  };

  const getZoneStatusIcon = (status: Zone['status']) => {
    switch (status) {
      case 'full':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'partial':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'none':
        return <XCircle className="w-5 h-5 text-red-600" />;
    }
  };

  const getPriorityBadgeVariant = (priority: SupportTicket['priority']) => {
    switch (priority) {
      case 'critical':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      case 'low':
        return 'default';
    }
  };

  const getTicketStatusBadgeVariant = (status: SupportTicket['status']) => {
    switch (status) {
      case 'resolved':
      case 'closed':
        return 'success';
      case 'in_progress':
        return 'warning';
      case 'open':
        return 'info';
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  const onlineCameras = cameras.filter((c) => c.status === 'online').length;
  const totalCameras = cameras.length;
  const systemUptime =
    cameras.reduce((sum, cam) => sum + cam.uptime, 0) / cameras.length;
  const openTickets = tickets.filter((t) => t.status === 'open' || t.status === 'in_progress')
    .length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">System Health & Support</h1>
        <p className="text-gray-600 mt-1">
          Monitor camera reliability and track support requests
        </p>
      </div>

      {/* Top: Camera Health Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Cameras Online</p>
              <p className="text-2xl font-bold text-gray-900">
                {onlineCameras}/{totalCameras}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">System Uptime</p>
              <p className="text-2xl font-bold text-gray-900">{systemUptime.toFixed(1)}%</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Zones Monitored</p>
              <p className="text-2xl font-bold text-gray-900">{zones.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Open Tickets</p>
              <p className="text-2xl font-bold text-gray-900">{openTickets}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Middle: Camera List (Primary Focus - 2 columns) */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Camera Status</h2>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  Online
                </span>
                <span className="flex items-center gap-1 ml-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  Offline
                </span>
                <span className="flex items-center gap-1 ml-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  Error
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {cameras.map((camera) => (
                <div
                  key={camera._id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="mt-1">{getStatusIcon(camera.status)}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{camera.name}</h3>
                          <Badge variant={getStatusBadgeVariant(camera.status)} size="sm">
                            {camera.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {camera.location}
                          </span>
                          <span>Zone: {camera.zone}</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>{camera.resolution}</span>
                          <span>{camera.fps} FPS</span>
                          <span>Uptime: {camera.uptime.toFixed(1)}%</span>
                        </div>
                        {camera.issues && camera.issues.length > 0 && (
                          <div className="mt-2 space-y-1">
                            {camera.issues.map((issue, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-2 text-xs text-yellow-700 bg-yellow-50 px-2 py-1 rounded"
                              >
                                <AlertTriangle className="w-3 h-3" />
                                {issue}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right text-xs text-gray-500">
                      Last seen:{' '}
                      {new Date(camera.lastOnline).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Bottom: Zone Coverage Checklist */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Zone Coverage Analysis
            </h2>
            <div className="space-y-3">
              {zones.map((zone) => (
                <div
                  key={zone._id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      {getZoneStatusIcon(zone.status)}
                      <div>
                        <h3 className="font-semibold text-gray-900">{zone.name}</h3>
                        <p className="text-sm text-gray-600">
                          {zone.camerasCount} camera{zone.camerasCount !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">
                        {zone.coveragePercentage}%
                      </p>
                      <p className="text-xs text-gray-500">Coverage</p>
                    </div>
                  </div>
                  {zone.gaps && zone.gaps.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs font-medium text-gray-700 mb-2">
                        Coverage Gaps:
                      </p>
                      <ul className="space-y-1">
                        {zone.gaps.map((gap, idx) => (
                          <li key={idx} className="text-xs text-gray-600 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                            {gap}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right: Support Tickets */}
        <div>
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Support Tickets</h2>
              <Button size="sm" onClick={() => setIsTicketModalOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                New Ticket
              </Button>
            </div>

            <div className="space-y-3">
              {tickets.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-8">
                  No support tickets yet
                </p>
              ) : (
                tickets.map((ticket) => (
                  <div
                    key={ticket._id}
                    className="border border-gray-200 rounded-lg p-3 hover:border-primary transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs font-mono text-gray-500">
                        {ticket.ticketNumber}
                      </span>
                      <div className="flex gap-2">
                        <Badge variant={getPriorityBadgeVariant(ticket.priority)} size="sm">
                          {ticket.priority}
                        </Badge>
                        <Badge variant={getTicketStatusBadgeVariant(ticket.status)} size="sm">
                          {ticket.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1 text-sm">
                      {ticket.title}
                    </h3>
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                      {ticket.description}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span className="capitalize">{ticket.category}</span>
                      <span>
                        {new Date(ticket.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                    {ticket.assignedTo && (
                      <div className="mt-2 text-xs text-gray-600">
                        Assigned to: {ticket.assignedTo}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Create Ticket Modal */}
      <Modal
        isOpen={isTicketModalOpen}
        onClose={() => setIsTicketModalOpen(false)}
        title="Create Support Ticket"
      >
        <form onSubmit={handleCreateTicket} className="space-y-4">
          <Input
            label="Title"
            value={ticketFormData.title}
            onChange={(e) =>
              setTicketFormData({ ...ticketFormData, title: e.target.value })
            }
            required
            placeholder="Brief description of the issue"
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={ticketFormData.description}
              onChange={(e) =>
                setTicketFormData({ ...ticketFormData, description: e.target.value })
              }
              required
              rows={4}
              placeholder="Detailed description of the issue..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            />
          </div>

          <Select
            label="Category"
            value={ticketFormData.category}
            onChange={(e) =>
              setTicketFormData({
                ...ticketFormData,
                category: e.target.value as any,
              })
            }
            options={[
              { value: 'camera', label: 'Camera Issue' },
              { value: 'system', label: 'System Issue' },
              { value: 'network', label: 'Network Issue' },
              { value: 'other', label: 'Other' },
            ]}
          />

          <Select
            label="Priority"
            value={ticketFormData.priority}
            onChange={(e) =>
              setTicketFormData({
                ...ticketFormData,
                priority: e.target.value as any,
              })
            }
            options={[
              { value: 'low', label: 'Low' },
              { value: 'medium', label: 'Medium' },
              { value: 'high', label: 'High' },
              { value: 'critical', label: 'Critical' },
            ]}
          />

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsTicketModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create Ticket</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
