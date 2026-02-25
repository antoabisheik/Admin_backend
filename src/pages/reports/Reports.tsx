import React, { useState } from 'react';
import {
  Download,
  FileText,
  Calendar,
  DollarSign,
  Users,
  TrendingUp,
  AlertCircle,
  BarChart3,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import toast from 'react-hot-toast';

interface ReportCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  formats: ('PDF' | 'CSV')[];
  color: string;
}

export const Reports: React.FC = () => {
  const [generatingReportId, setGeneratingReportId] = useState<string | null>(null);

  const reportCards: ReportCard[] = [
    {
      id: 'weekly-summary',
      title: 'Weekly Academy Summary',
      description: 'Comprehensive overview of academy performance this week',
      icon: <BarChart3 className="w-8 h-8" />,
      formats: ['PDF'],
      color: 'primary',
    },
    {
      id: 'trainer-performance',
      title: 'Trainer Performance Report',
      description: 'Individual trainer metrics, sessions conducted, and trainee progress',
      icon: <Users className="w-8 h-8" />,
      formats: ['PDF', 'CSV'],
      color: 'blue',
    },
    {
      id: 'collections',
      title: 'Collections Report',
      description: 'Payment collection summary with method breakdown',
      icon: <DollarSign className="w-8 h-8" />,
      formats: ['CSV'],
      color: 'green',
    },
    {
      id: 'revenue',
      title: 'Revenue Report',
      description: 'Monthly and quarterly revenue breakdown with trends',
      icon: <TrendingUp className="w-8 h-8" />,
      formats: ['PDF'],
      color: 'green',
    },
    {
      id: 'outstanding-dues',
      title: 'Outstanding Dues Report',
      description: 'List of all overdue invoices and pending payments',
      icon: <AlertCircle className="w-8 h-8" />,
      formats: ['CSV', 'PDF'],
      color: 'amber',
    },
    {
      id: 'trainee-progress',
      title: 'Trainee Progress Report',
      description: 'Individual trainee progress metrics and milestones',
      icon: <Calendar className="w-8 h-8" />,
      formats: ['PDF'],
      color: 'purple',
    },
  ];

  const handleGenerateReport = async (reportId: string, format: 'PDF' | 'CSV') => {
    setGeneratingReportId(reportId);

    // Simulate report generation
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setGeneratingReportId(null);
    toast.success(`${format} report generated successfully`);

    // In a real implementation, this would trigger a download
    console.log(`Generating ${reportId} in ${format} format`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-600 mt-1">Generate and download pre-built reports</p>
      </div>

      {/* Info Card */}
      <Card className="bg-gradient-to-br from-primary-50/30 to-white border-primary/20">
        <div className="flex items-start gap-4">
          <div className="bg-primary/10 p-3 rounded-lg">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Export Center</h3>
            <p className="text-sm text-gray-600">
              Generate professional reports for academy insights, financial analysis, and compliance.
              All reports include date ranges and can be exported to PDF or CSV formats.
            </p>
          </div>
        </div>
      </Card>

      {/* Pre-built Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportCards.map((report) => (
          <ReportCardComponent
            key={report.id}
            report={report}
            onGenerate={handleGenerateReport}
            isGenerating={generatingReportId === report.id}
          />
        ))}
      </div>

      {/* Usage Tips */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Report Usage Tips</h3>
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
            <p>
              <strong>Weekly Summary:</strong> Best for board meetings and quick performance reviews
            </p>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
            <p>
              <strong>Collections Report:</strong> Use for reconciliation and understanding payment
              patterns
            </p>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
            <p>
              <strong>Outstanding Dues:</strong> Generate before month-end for follow-ups
            </p>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
            <p>
              <strong>CSV exports:</strong> Perfect for further analysis in Excel or Google Sheets
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

const ReportCardComponent: React.FC<{
  report: ReportCard;
  onGenerate: (reportId: string, format: 'PDF' | 'CSV') => void;
  isGenerating: boolean;
}> = ({ report, onGenerate, isGenerating }) => {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary',
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    amber: 'bg-amber-100 text-amber-600',
    purple: 'bg-purple-100 text-purple-600',
  };

  return (
    <Card className="hover:shadow-md transition-all">
      <div className="space-y-4">
        {/* Icon & Title */}
        <div className="flex items-start gap-3">
          <div className={`p-3 rounded-lg ${colorClasses[report.color as keyof typeof colorClasses]}`}>
            {report.icon}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{report.title}</h3>
            <p className="text-sm text-gray-600 mt-1">{report.description}</p>
          </div>
        </div>

        {/* Generate Buttons */}
        <div className="flex gap-2 pt-2 border-t border-gray-200">
          {report.formats.map((format) => (
            <Button
              key={format}
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => onGenerate(report.id, format)}
              isLoading={isGenerating}
              disabled={isGenerating}
            >
              <Download className="w-3 h-3 mr-1.5" />
              {format}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
};
