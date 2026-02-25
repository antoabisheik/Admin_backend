import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { CreatePromotion } from './CreatePromotion';
import { PromotionsHistory } from './PromotionsHistory';

type TabType = 'create' | 'history';

interface PromotionsProps {
  defaultTab?: TabType;
}

export const Promotions: React.FC<PromotionsProps> = ({ defaultTab = 'create' }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>(defaultTab);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    navigate(tab === 'create' ? '/promotions/create' : '/promotions/history');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Promotions & Upsell</h1>
        <p className="text-gray-600 mt-1">
          Create offers and track engagement across your channels
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => handleTabChange('create')}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-colors
              ${
                activeTab === 'create'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            <Plus className="w-4 h-4 inline-block mr-2 -mt-0.5" />
            Create Promotion
          </button>
          <button
            onClick={() => handleTabChange('history')}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-colors
              ${
                activeTab === 'history'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            Promotions History
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'create' && <CreatePromotion />}
        {activeTab === 'history' && <PromotionsHistory />}
      </div>
    </div>
  );
};
