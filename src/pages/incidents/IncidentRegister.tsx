import React, { useEffect, useState } from 'react';
import {
  Download,
  Eye,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
  Filter,
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Select } from '../../components/ui/Select';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { Incident } from '../../types';
import { formatDate } from '../../utils/format';
import toast from 'react-hot-toast';

export const IncidentRegister: React.FC = () => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchIncidents();
  }, [typeFilter, severityFilter, statusFilter]);

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      // Simulate API call with mock data
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockIncidents: Incident[] = [
        {
          _id: '1',
          incidentId: 'INC-2024-001',
          dateTime: '2024-01-28T14:30:00Z',
          location: 'Main Gym - North Corner',
          zone: 'Training Area',
          incidentType: 'injury',
          severity: 'moderate',
          involvedParties: [
            {
              name: 'Rohan Mehta',
              role: 'trainee',
              contactInfo: '+91 98765 33333',
            },
          ],
          description:
            'Trainee slipped while performing deadlifts, twisted ankle. Area was wet from recent cleaning.',
          immediateAction:
            'Applied ice pack, elevated foot. Trainee able to walk with minimal pain. Advised to rest and monitor.',
          witnessDetails: 'Mohammed Ali (Trainer) was present and assisted immediately',
          followUpRequired: true,
          followUpNotes: 'Check with trainee tomorrow. Review floor cleaning procedures.',
          status: 'investigating',
          reportedBy: 'admin@smartanelite.com',
          assignedTo: 'Mohammed Ali',
          createdAt: '2024-01-28T14:45:00Z',
          updatedAt: '2024-01-28T15:00:00Z',
        },
        {
          _id: '2',
          incidentId: 'INC-2024-002',
          dateTime: '2024-01-27T10:15:00Z',
          location: 'Reception Area',
          zone: 'Entry Points',
          incidentType: 'behavioral',
          severity: 'minor',
          involvedParties: [
            {
              name: 'Unknown Visitor',
              role: 'visitor',
            },
          ],
          description:
            'Visitor became verbally aggressive when asked to sign in. Raised voice at reception staff.',
          immediateAction:
            'Security called, visitor asked to leave premises. No physical altercation occurred.',
          status: 'resolved',
          reportedBy: 'admin@smartanelite.com',
          resolvedAt: '2024-01-27T10:45:00Z',
          followUpRequired: false,
          createdAt: '2024-01-27T10:20:00Z',
          updatedAt: '2024-01-27T10:45:00Z',
        },
        {
          _id: '3',
          incidentId: 'INC-2024-003',
          dateTime: '2024-01-26T16:45:00Z',
          location: 'Yoga Studio',
          zone: 'Training Area',
          incidentType: 'equipment',
          severity: 'minor',
          involvedParties: [
            {
              name: 'Priya Sharma',
              role: 'trainer',
              contactInfo: 'priya.sharma@smartanelite.com',
            },
          ],
          description:
            'Yoga mat storage rack collapsed during class. Mats fell on floor, no injuries.',
          immediateAction:
            'Class paused, area cleared. Rack inspected and found to have loose screws. Equipment removed from use.',
          status: 'resolved',
          reportedBy: 'admin@smartanelite.com',
          resolvedAt: '2024-01-26T17:15:00Z',
          followUpRequired: true,
          followUpNotes: 'Replace rack, inspect all similar equipment',
          createdAt: '2024-01-26T17:00:00Z',
          updatedAt: '2024-01-26T17:15:00Z',
        },
        {
          _id: '4',
          incidentId: 'INC-2024-004',
          dateTime: '2024-01-25T08:30:00Z',
          location: 'Parking Lot',
          zone: 'Outdoor',
          incidentType: 'safety',
          severity: 'moderate',
          involvedParties: [
            {
              name: 'Aditya Verma',
              role: 'trainee',
              contactInfo: '+91 98765 11111',
            },
          ],
          description:
            'Trainee reported pothole in parking lot caused near-miss incident. Vehicle swerved to avoid.',
          immediateAction:
            'Area marked with cones. Facilities team notified for immediate repair.',
          status: 'closed',
          reportedBy: 'admin@smartanelite.com',
          assignedTo: 'Facilities Team',
          resolvedAt: '2024-01-25T15:00:00Z',
          followUpRequired: false,
          createdAt: '2024-01-25T09:00:00Z',
          updatedAt: '2024-01-25T15:30:00Z',
        },
        {
          _id: '5',
          incidentId: 'INC-2024-005',
          dateTime: '2024-01-24T12:00:00Z',
          location: 'Main Gym',
          zone: 'Training Area',
          incidentType: 'injury',
          severity: 'minor',
          involvedParties: [
            {
              name: 'Sanya Iyer',
              role: 'trainee',
              contactInfo: '+91 98765 77777',
            },
          ],
          description:
            'Trainee experienced minor muscle strain during warm-up exercises.',
          immediateAction:
            'Training session stopped. Ice applied, trainee advised to rest. No visible swelling.',
          witnessDetails: 'Rajesh Kumar (Head Trainer) supervised and provided first aid',
          status: 'closed',
          reportedBy: 'admin@smartanelite.com',
          resolvedAt: '2024-01-24T12:30:00Z',
          followUpRequired: false,
          createdAt: '2024-01-24T12:15:00Z',
          updatedAt: '2024-01-24T12:30:00Z',
        },
      ];

      let filtered = mockIncidents;

      if (typeFilter !== 'all') {
        filtered = filtered.filter((inc) => inc.incidentType === typeFilter);
      }

      if (severityFilter !== 'all') {
        filtered = filtered.filter((inc) => inc.severity === severityFilter);
      }

      if (statusFilter !== 'all') {
        filtered = filtered.filter((inc) => inc.status === statusFilter);
      }

      setIncidents(filtered);
    } catch (error) {
      toast.error('Failed to load incidents');
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    toast.success('Exporting incident register as CSV...');
    // In real implementation, generate and download CSV
  };

  const getSeverityBadgeVariant = (severity: Incident['severity']) => {
    switch (severity) {
      case 'critical':
        return 'error';
      case 'major':
        return 'warning';
      case 'moderate':
        return 'info';
      case 'minor':
        return 'default';
    }
  };

  const getStatusIcon = (status: Incident['status']) => {
    switch (status) {
      case 'reported':
        return <AlertCircle className="w-4 h-4" />;
      case 'investigating':
        return <Clock className="w-4 h-4" />;
      case 'resolved':
        return <CheckCircle className="w-4 h-4" />;
      case 'closed':
        return <XCircle className="w-4 h-4" />;
    }
  };

  const getStatusBadgeVariant = (status: Incident['status']) => {
    switch (status) {
      case 'reported':
        return 'warning';
      case 'investigating':
        return 'info';
      case 'resolved':
        return 'success';
      case 'closed':
        return 'default';
    }
  };

  const getIncidentTypeLabel = (type: Incident['incidentType']) => {
    const labels: Record<string, string> = {
      injury: 'Injury',
      equipment: 'Equipment',
      safety: 'Safety Hazard',
      behavioral: 'Behavioral',
      other: 'Other',
    };
    return labels[type] || type;
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <p className="text-sm text-gray-600 mb-1">Total Incidents</p>
          <p className="text-3xl font-bold text-gray-900">{incidents.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-600 mb-1">Open/Investigating</p>
          <p className="text-3xl font-bold text-yellow-600">
            {
              incidents.filter((i) => i.status === 'reported' || i.status === 'investigating')
                .length
            }
          </p>
        </Card>
        <Card>
          <p className="text-sm text-gray-600 mb-1">Resolved</p>
          <p className="text-3xl font-bold text-green-600">
            {incidents.filter((i) => i.status === 'resolved').length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-gray-600 mb-1">Closed</p>
          <p className="text-3xl font-bold text-gray-600">
            {incidents.filter((i) => i.status === 'closed').length}
          </p>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <Select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Types' },
                { value: 'injury', label: 'Injury' },
                { value: 'equipment', label: 'Equipment' },
                { value: 'safety', label: 'Safety Hazard' },
                { value: 'behavioral', label: 'Behavioral' },
                { value: 'other', label: 'Other' },
              ]}
              className="w-48"
            />
            <Select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Severities' },
                { value: 'minor', label: 'Minor' },
                { value: 'moderate', label: 'Moderate' },
                { value: 'major', label: 'Major' },
                { value: 'critical', label: 'Critical' },
              ]}
              className="w-48"
            />
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Statuses' },
                { value: 'reported', label: 'Reported' },
                { value: 'investigating', label: 'Investigating' },
                { value: 'resolved', label: 'Resolved' },
                { value: 'closed', label: 'Closed' },
              ]}
              className="w-48"
            />
          </div>
          <Button variant="secondary" onClick={handleExportCSV}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </Card>

      {/* Incidents Table */}
      <Card padding="none">
        {incidents.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            No incidents found matching the selected filters
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Incident ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Date & Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Severity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Involved
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {incidents.map((incident) => (
                  <tr key={incident._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-mono font-semibold text-gray-900">
                        {incident.incidentId}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {formatDate(incident.dateTime)}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(incident.dateTime).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900 capitalize">
                        {getIncidentTypeLabel(incident.incidentType)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={getSeverityBadgeVariant(incident.severity)} size="sm">
                        {incident.severity}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{incident.location}</div>
                      <div className="text-xs text-gray-500">{incident.zone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {incident.involvedParties[0].name}
                      </div>
                      {incident.involvedParties.length > 1 && (
                        <div className="text-xs text-gray-500">
                          +{incident.involvedParties.length - 1} more
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(incident.status)}
                        <Badge variant={getStatusBadgeVariant(incident.status)} size="sm">
                          {incident.status}
                        </Badge>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => toast('View incident detail (coming soon)')}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};
