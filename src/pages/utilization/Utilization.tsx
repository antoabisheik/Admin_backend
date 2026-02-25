import React, { useState } from 'react';
import { TrendingUp, Users, Clock, AlertTriangle, Activity, ArrowUp, ArrowDown } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadialBarChart,
  RadialBar,
  Cell,
} from 'recharts';

const weeklyHeatmapData = {
  hours: ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'],
  data: {
    Monday: [18, 32, 28, 15, 12, 10, 8, 6, 8, 14, 22, 38, 42, 40, 28, 15],
    Tuesday: [20, 35, 30, 16, 14, 11, 7, 5, 7, 15, 25, 42, 48, 45, 32, 18],
    Wednesday: [22, 36, 32, 18, 15, 12, 8, 6, 9, 16, 26, 44, 50, 46, 34, 20],
    Thursday: [20, 34, 30, 17, 14, 11, 7, 5, 8, 15, 24, 40, 46, 44, 30, 16],
    Friday: [18, 30, 26, 14, 12, 10, 6, 5, 7, 14, 22, 36, 40, 38, 25, 12],
    Saturday: [25, 38, 42, 40, 35, 28, 18, 14, 16, 22, 30, 35, 32, 25, 18, 10],
    Sunday: [15, 28, 35, 38, 32, 25, 18, 12, 10, 14, 20, 22, 18, 12, 8, 5],
  },
};

const getCongestionColor = (count: number) => {
  if (count >= 45) return '#FFCDD2'; // critical
  if (count >= 35) return '#FFCCBC'; // very_high
  if (count >= 25) return '#FFE0B2'; // high
  if (count >= 15) return '#FFF9C4'; // moderate
  if (count >= 10) return '#C8E6C9'; // low
  return '#E8F5E9'; // very_low
};

const getCongestionLabel = (count: number) => {
  if (count >= 45) return 'Critical';
  if (count >= 35) return 'Very High';
  if (count >= 25) return 'High';
  if (count >= 15) return 'Moderate';
  if (count >= 10) return 'Low';
  return 'Very Low';
};

const todayTrendData = [
  { time: '13:00', count: 4 },
  { time: '13:15', count: 5 },
  { time: '13:30', count: 6 },
  { time: '13:45', count: 7 },
  { time: '14:00', count: 8 },
];

const peakInsights = [
  {
    timeRange: '17:00 - 20:00',
    days: 'Tue-Thu',
    avgOccupancy: 48,
    severity: 'critical',
    description: 'Weekday evening rush - consistently over capacity',
  },
  {
    timeRange: '06:30 - 08:30',
    days: 'Mon-Fri',
    avgOccupancy: 34,
    severity: 'high',
    description: 'Early morning rush - professionals before work',
  },
  {
    timeRange: '07:00 - 11:00',
    days: 'Saturday',
    avgOccupancy: 42,
    severity: 'high',
    description: 'Weekend morning rush - families and recreational athletes',
  },
];

const offPeakInsights = [
  {
    timeRange: '12:00 - 15:00',
    days: 'Mon-Fri',
    avgOccupancy: 6,
    utilization: 15,
    potentialRevenue: '₹25,000-40,000/month',
  },
  {
    timeRange: '14:00 - 21:00',
    days: 'Sunday',
    avgOccupancy: 14,
    utilization: 35,
    potentialRevenue: '₹10,000-15,000/month',
  },
];

const healthScoreData = [
  { name: 'Traffic Balance', score: 72, fill: '#3B82F6' },
  { name: 'Trainer Coverage', score: 85, fill: '#10B981' },
  { name: 'Equipment Health', score: 82, fill: '#8B5CF6' },
  { name: 'Peak Management', score: 65, fill: '#F59E0B' },
  { name: 'Satisfaction', score: 88, fill: '#EC4899' },
];

export const Utilization: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<string>('Monday');

  const hourlyData = weeklyHeatmapData.hours.map((hour, index) => ({
    hour,
    count: weeklyHeatmapData.data[selectedDay as keyof typeof weeklyHeatmapData.data][index],
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Facility Utilization</h1>
        <p className="text-gray-600 mt-1">
          Track facility usage, peak hours, and capacity optimization
        </p>
      </div>

      {/* Real-Time Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Now</p>
              <p className="text-3xl font-bold text-gray-900">8</p>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                <ArrowUp className="w-3 h-3" /> +3 vs yesterday
              </p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Users className="w-6 h-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Footfall Today</p>
              <p className="text-3xl font-bold text-gray-900">87</p>
              <p className="text-xs text-gray-500 mt-1">Peak: 28 at 07:00</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Expected Peak</p>
              <p className="text-3xl font-bold text-gray-900">46</p>
              <p className="text-xs text-gray-500 mt-1">Today at 18:00</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Health Score</p>
              <p className="text-3xl font-bold text-green-600">78</p>
              <p className="text-xs text-gray-500 mt-1">Good</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Last 60 Minutes Trend */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Last 60 Minutes Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={todayTrendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="count" stroke="#004D40" strokeWidth={2} dot={{ fill: '#004D40' }} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Weekly Heatmap */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Traffic Heatmap</h3>

        {/* Day Selector */}
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {Object.keys(weeklyHeatmapData.data).map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                selectedDay === day
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Hourly Chart */}
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={hourlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="hour" />
            <YAxis label={{ value: 'Trainees', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const count = payload[0].value as number;
                  return (
                    <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                      <p className="font-semibold">{payload[0].payload.hour}</p>
                      <p className="text-gray-700">Count: {count}</p>
                      <p className="text-sm" style={{ color: getCongestionColor(count) }}>
                        {getCongestionLabel(count)}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {hourlyData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getCongestionColor(entry.count)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#E8F5E9' }}></div>
            <span>Very Low (0-10)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#C8E6C9' }}></div>
            <span>Low (10-15)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#FFF9C4' }}></div>
            <span>Moderate (15-25)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#FFE0B2' }}></div>
            <span>High (25-35)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#FFCCBC' }}></div>
            <span>Very High (35-45)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: '#FFCDD2' }}></div>
            <span>Critical (45+)</span>
          </div>
        </div>
      </Card>

      {/* Peak and Off-Peak Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Peak Hours */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            Peak Hour Congestion
          </h3>
          <div className="space-y-4">
            {peakInsights.map((peak, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">{peak.timeRange}</p>
                    <p className="text-sm text-gray-600">{peak.days}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      peak.severity === 'critical'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}
                  >
                    {peak.severity.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mb-2">{peak.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-600">Avg Occupancy:</span>
                  <span className="font-semibold text-gray-900">{peak.avgOccupancy} trainees</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Off-Peak Opportunities */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            Off-Peak Opportunities
          </h3>
          <div className="space-y-4">
            {offPeakInsights.map((offpeak, index) => (
              <div key={index} className="border border-green-200 bg-green-50 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">{offpeak.timeRange}</p>
                    <p className="text-sm text-gray-600">{offpeak.days}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full text-xs font-semibold">
                    {offpeak.utilization}% UTILIZED
                  </span>
                </div>
                <div className="space-y-2 mt-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Avg Occupancy:</span>
                    <span className="font-semibold text-gray-900">{offpeak.avgOccupancy} trainees</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Revenue Potential:</span>
                    <span className="font-semibold text-green-700">{offpeak.potentialRevenue}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Health Score Breakdown */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Academy Health Score Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={healthScoreData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" domain={[0, 100]} />
            <YAxis dataKey="name" type="category" width={150} />
            <Tooltip />
            <Bar dataKey="score" radius={[0, 4, 4, 0]}>
              {healthScoreData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};
