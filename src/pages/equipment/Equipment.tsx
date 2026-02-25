import React, { useState } from 'react';
import { Dumbbell, CheckCircle, AlertTriangle, Wrench, Filter, TrendingUp } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Select } from '../../components/ui/Select';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const equipmentData = [
  { id: 'equip_001', name: 'Squat Rack #1', category: 'Strength - Racks', zone: 'Main Gym Floor', status: 'active', peakUtilization: 95, avgDailyUsageHours: 8.5, needsAttention: true, attentionReason: 'High usage - maintenance recommended', lastMaintenance: '2024-12-10', nextMaintenance: '2025-03-10' },
  { id: 'equip_002', name: 'Squat Rack #2', category: 'Strength - Racks', zone: 'Main Gym Floor', status: 'active', peakUtilization: 92, avgDailyUsageHours: 8.2, needsAttention: false, attentionReason: null, lastMaintenance: '2025-01-05', nextMaintenance: '2025-04-05' },
  { id: 'equip_003', name: 'Squat Rack #3', category: 'Strength - Racks', zone: 'Main Gym Floor', status: 'active', peakUtilization: 88, avgDailyUsageHours: 7.8, needsAttention: false, attentionReason: null, lastMaintenance: '2025-01-10', nextMaintenance: '2025-04-10' },
  { id: 'equip_004', name: 'Bench Press Station #1', category: 'Strength - Benches', zone: 'Main Gym Floor', status: 'active', peakUtilization: 90, avgDailyUsageHours: 7.5, needsAttention: true, attentionReason: 'Maintenance overdue', lastMaintenance: '2024-11-20', nextMaintenance: '2025-02-20' },
  { id: 'equip_005', name: 'Bench Press Station #2', category: 'Strength - Benches', zone: 'Main Gym Floor', status: 'active', peakUtilization: 87, avgDailyUsageHours: 7.2, needsAttention: false, attentionReason: null, lastMaintenance: '2025-01-08', nextMaintenance: '2025-04-08' },
  { id: 'equip_010', name: 'Leg Press Machine', category: 'Strength - Machines', zone: 'Main Gym Floor', status: 'active', peakUtilization: 80, avgDailyUsageHours: 7.0, needsAttention: true, attentionReason: 'Maintenance due soon', lastMaintenance: '2024-11-30', nextMaintenance: '2025-02-28' },
  { id: 'equip_013', name: 'Treadmill #1', category: 'Cardio - Treadmills', zone: 'Cardio Zone', status: 'active', peakUtilization: 85, avgDailyUsageHours: 8.0, needsAttention: false, attentionReason: null, lastMaintenance: '2025-01-10', nextMaintenance: '2025-04-10' },
  { id: 'equip_014', name: 'Treadmill #2', category: 'Cardio - Treadmills', zone: 'Cardio Zone', status: 'active', peakUtilization: 82, avgDailyUsageHours: 7.8, needsAttention: false, attentionReason: null, lastMaintenance: '2025-01-10', nextMaintenance: '2025-04-10' },
  { id: 'equip_015', name: 'Treadmill #3', category: 'Cardio - Treadmills', zone: 'Cardio Zone', status: 'active', peakUtilization: 78, avgDailyUsageHours: 7.2, needsAttention: false, attentionReason: null, lastMaintenance: '2025-01-10', nextMaintenance: '2025-04-10' },
  { id: 'equip_017', name: 'Treadmill #5', category: 'Cardio - Treadmills', zone: 'Cardio Zone', status: 'out_of_service', peakUtilization: 0, avgDailyUsageHours: 0, needsAttention: true, attentionReason: 'Motor replacement needed - awaiting parts', lastMaintenance: '2024-12-20', nextMaintenance: null },
  { id: 'equip_020', name: 'Rowing Machine #1', category: 'Cardio - Rowing', zone: 'Cardio Zone', status: 'active', peakUtilization: 55, avgDailyUsageHours: 4.0, needsAttention: false, attentionReason: null, lastMaintenance: '2024-12-15', nextMaintenance: '2025-03-15' },
  { id: 'equip_021', name: 'Rowing Machine #2', category: 'Cardio - Rowing', zone: 'Cardio Zone', status: 'active', peakUtilization: 48, avgDailyUsageHours: 3.5, needsAttention: false, attentionReason: null, lastMaintenance: '2025-01-08', nextMaintenance: '2025-04-08' },
  { id: 'equip_024', name: 'CrossFit Rig (8-station)', category: 'Functional - Rigs', zone: 'CrossFit Area', status: 'active', peakUtilization: 92, avgDailyUsageHours: 6.5, needsAttention: false, attentionReason: null, lastMaintenance: '2025-01-15', nextMaintenance: '2025-04-15' },
  { id: 'equip_028', name: 'Assault Bike #1', category: 'Functional - Bikes', zone: 'CrossFit Area', status: 'active', peakUtilization: 88, avgDailyUsageHours: 5.2, needsAttention: false, attentionReason: null, lastMaintenance: '2025-01-10', nextMaintenance: '2025-04-10' },
  { id: 'equip_032', name: 'Heavy Bag #1', category: 'Boxing - Bags', zone: 'Boxing Ring & Area', status: 'active', peakUtilization: 78, avgDailyUsageHours: 4.5, needsAttention: false, attentionReason: null, lastMaintenance: '2024-12-01', nextMaintenance: '2025-06-01' },
  { id: 'equip_037', name: 'Bowling Machine', category: 'Cricket - Machines', zone: 'Cricket Nets', status: 'active', peakUtilization: 88, avgDailyUsageHours: 5.5, needsAttention: false, attentionReason: null, lastMaintenance: '2025-01-15', nextMaintenance: '2025-04-15' },
];

const categoryUtilizationData = [
  { category: 'Strength - Racks', peakUtilization: 92, status: 'bottleneck', color: '#EF4444' },
  { category: 'Strength - Benches', peakUtilization: 88, status: 'high_demand', color: '#F59E0B' },
  { category: 'Strength - Machines', peakUtilization: 75, status: 'healthy', color: '#10B981' },
  { category: 'Cardio - Treadmills', peakUtilization: 82, status: 'attention', color: '#F59E0B' },
  { category: 'Cardio - Rowing', peakUtilization: 52, status: 'underutilized', color: '#3B82F6' },
  { category: 'Functional - Rigs', peakUtilization: 92, status: 'bottleneck', color: '#EF4444' },
];

const statusDistribution = [
  { name: 'Active', value: 39, color: '#10B981' },
  { name: 'Out of Service', value: 1, color: '#EF4444' },
];

const bottleneckAlerts = [
  { equipment: 'Squat Rack #1', zone: 'Main Gym Floor', severity: 'high', message: '95% peak utilization - queuing observed during 6-8 AM and 5-8 PM' },
  { equipment: 'CrossFit Rig', zone: 'CrossFit Area', severity: 'high', message: '92% utilization during WOD classes' },
  { equipment: 'Treadmill #5', zone: 'Cardio Zone', severity: 'critical', message: 'Out of service - motor replacement pending' },
];

export const Equipment: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredEquipment = equipmentData.filter((item) => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && !item.category.includes(categoryFilter)) return false;
    return true;
  });

  const activeCount = equipmentData.filter(e => e.status === 'active').length;
  const outOfServiceCount = equipmentData.filter(e => e.status === 'out_of_service').length;
  const needsAttentionCount = equipmentData.filter(e => e.needsAttention).length;
  const avgUtilization = Math.round(equipmentData.reduce((sum, e) => sum + e.peakUtilization, 0) / equipmentData.length);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Equipment Management</h1>
        <p className="text-gray-600 mt-1">
          Track equipment inventory, maintenance schedules, and utilization metrics
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary-50 rounded-lg">
              <Dumbbell className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Equipment</p>
              <p className="text-2xl font-bold text-gray-900">{equipmentData.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active</p>
              <p className="text-2xl font-bold text-gray-900">{activeCount}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-50 rounded-lg">
              <Wrench className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Needs Attention</p>
              <p className="text-2xl font-bold text-gray-900">{needsAttentionCount}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-50 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Out of Service</p>
              <p className="text-2xl font-bold text-gray-900">{outOfServiceCount}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottleneck Alerts */}
      {bottleneckAlerts.length > 0 && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            Critical Equipment Alerts
          </h3>
          <div className="space-y-3">
            {bottleneckAlerts.map((alert, index) => (
              <div
                key={index}
                className={`border-l-4 p-4 rounded-r-lg ${
                  alert.severity === 'critical'
                    ? 'border-red-500 bg-red-50'
                    : 'border-orange-500 bg-orange-50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{alert.equipment}</p>
                    <p className="text-sm text-gray-600">{alert.zone}</p>
                    <p className="text-sm text-gray-700 mt-2">{alert.message}</p>
                  </div>
                  <Badge variant={alert.severity === 'critical' ? 'error' : 'warning'}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Utilization */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Utilization</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryUtilizationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" angle={-15} textAnchor="end" height={100} interval={0} fontSize={11} />
              <YAxis label={{ value: 'Peak Utilization %', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Bar dataKey="peakUtilization" radius={[4, 4, 0, 0]}>
                {categoryUtilizationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-3 mt-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: '#EF4444' }}></div>
              <span>Bottleneck (90%+)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: '#F59E0B' }}></div>
              <span>High Demand (75-90%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: '#10B981' }}></div>
              <span>Healthy (50-75%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: '#3B82F6' }}></div>
              <span>Underutilized (&lt;50%)</span>
            </div>
          </div>
        </Card>

        {/* Status Distribution */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Equipment Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">Average Equipment Utilization</p>
            <p className="text-3xl font-bold text-gray-900">{avgUtilization}%</p>
          </div>
        </Card>
      </div>

      {/* Equipment Inventory Table */}
      <Card padding="none">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Equipment Inventory</h3>
            <div className="flex items-center gap-3">
              <Filter className="w-5 h-5 text-gray-600" />
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={[
                  { value: 'all', label: 'All Status' },
                  { value: 'active', label: 'Active' },
                  { value: 'out_of_service', label: 'Out of Service' },
                ]}
                className="w-40"
              />
              <Select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                options={[
                  { value: 'all', label: 'All Categories' },
                  { value: 'Strength', label: 'Strength' },
                  { value: 'Cardio', label: 'Cardio' },
                  { value: 'Functional', label: 'Functional' },
                  { value: 'Boxing', label: 'Boxing' },
                  { value: 'Cricket', label: 'Cricket' },
                ]}
                className="w-48"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Equipment</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Zone</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Utilization</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Avg Usage</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Next Maintenance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredEquipment.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-gray-900">{item.name}</p>
                      {item.needsAttention && (
                        <p className="text-xs text-orange-600 flex items-center gap-1 mt-1">
                          <AlertTriangle className="w-3 h-3" />
                          {item.attentionReason}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{item.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{item.zone}</td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        item.status === 'active'
                          ? 'success'
                          : item.status === 'out_of_service'
                          ? 'error'
                          : 'warning'
                      }
                      size="sm"
                    >
                      {item.status === 'active' ? 'Active' : 'Out of Service'}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                        <div
                          className={`h-2 rounded-full ${
                            item.peakUtilization >= 90
                              ? 'bg-red-500'
                              : item.peakUtilization >= 75
                              ? 'bg-orange-500'
                              : item.peakUtilization >= 50
                              ? 'bg-green-500'
                              : 'bg-blue-500'
                          }`}
                          style={{ width: `${item.peakUtilization}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-700">{item.peakUtilization}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{item.avgDailyUsageHours}h/day</td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {item.nextMaintenance || 'Pending'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
