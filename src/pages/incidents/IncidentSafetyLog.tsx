import React, { useState } from 'react';
import { FileText, List } from 'lucide-react';
import { ReportIncident } from './ReportIncident';
import { IncidentRegister } from './IncidentRegister';

type TabType = 'report' | 'register';

export const IncidentSafetyLog: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('report');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Incident & Safety Log</h1>
        <p className="text-gray-600 mt-1">
          Log incidents quickly and maintain an audit-friendly history
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('report')}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2
              ${
                activeTab === 'report'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            <FileText className="w-4 h-4" />
            Report Incident
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2
              ${
                activeTab === 'register'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            <List className="w-4 h-4" />
            Incident Register
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'report' && <ReportIncident />}
        {activeTab === 'register' && <IncidentRegister />}
      </div>
    </div>
  );
};
