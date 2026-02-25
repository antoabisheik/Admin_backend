import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Check, X } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { formatCurrency } from '../../utils/format';
import toast from 'react-hot-toast';

interface Plan {
  id: string;
  name: string;
  amount: number;
  billingCycle: 'monthly' | 'yearly';
  description: string;
  features: string[];
  isActive: boolean;
  createdAt: string;
}

export const PlansList: React.FC = () => {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock plans data matching the spec
  const mockPlans: Plan[] = [
    {
      id: 'plan_001',
      name: 'Basic',
      amount: 3500,
      billingCycle: 'monthly',
      description: 'Access to group classes, basic equipment, 3 days/week',
      features: ['Group classes', 'Basic equipment access', '3 days per week', 'Locker facility'],
      isActive: true,
      createdAt: '2023-01-01',
    },
    {
      id: 'plan_002',
      name: 'Standard',
      amount: 5500,
      billingCycle: 'monthly',
      description: 'Full gym access, group classes, 5 days/week, nutrition guidance',
      features: [
        'Full gym access',
        'All group classes',
        '5 days per week',
        'Basic nutrition plan',
        'Locker facility',
        'Fitness assessment',
      ],
      isActive: true,
      createdAt: '2023-01-01',
    },
    {
      id: 'plan_003',
      name: 'Premium',
      amount: 8000,
      billingCycle: 'monthly',
      description: 'Unlimited access, personal training sessions, priority booking',
      features: [
        'Unlimited access',
        '2 PT sessions/month',
        'Priority class booking',
        'Custom nutrition plan',
        'Progress tracking',
        'Towel service',
        'Guest passes (2/month)',
      ],
      isActive: true,
      createdAt: '2023-01-01',
    },
    {
      id: 'plan_004',
      name: 'Elite Sports',
      amount: 12000,
      billingCycle: 'monthly',
      description: 'For competitive athletes - includes sport-specific coaching',
      features: [
        'Everything in Premium',
        '4 PT sessions/month',
        'Sport-specific coaching',
        'Video analysis',
        'Competition prep',
        'Recovery sessions',
        'Supplements discount',
      ],
      isActive: true,
      createdAt: '2023-06-01',
    },
    {
      id: 'plan_005',
      name: 'Annual Basic',
      amount: 35000,
      billingCycle: 'yearly',
      description: 'Basic plan - annual payment (2 months free)',
      features: ['All Basic features', '2 months free', 'Rate lock guarantee'],
      isActive: true,
      createdAt: '2023-01-01',
    },
    {
      id: 'plan_006',
      name: 'Annual Premium',
      amount: 80000,
      billingCycle: 'yearly',
      description: 'Premium plan - annual payment (2 months free)',
      features: ['All Premium features', '2 months free', 'Rate lock guarantee', 'Priority support'],
      isActive: true,
      createdAt: '2023-01-01',
    },
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPlans(mockPlans);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const monthlyPlans = plans.filter((p) => p.billingCycle === 'monthly');
  const annualPlans = plans.filter((p) => p.billingCycle === 'yearly');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Membership Plans</h1>
          <p className="text-gray-600 mt-1">Manage your academy's membership offerings</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Plan
        </Button>
      </div>

      {/* Monthly Plans */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Monthly Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {monthlyPlans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>

      {/* Annual Plans */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Annual Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {annualPlans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </div>
  );
};

const PlanCard: React.FC<{ plan: Plan }> = ({ plan }) => {
  const isPopular = plan.name === 'Premium';

  return (
    <Card className={`relative ${isPopular ? 'border-2 border-primary shadow-glow' : ''}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-gradient-primary text-white px-4 py-1 rounded-full text-xs font-semibold">
            Most Popular
          </span>
        </div>
      )}

      <div className="p-6 space-y-4">
        {/* Plan Header */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
            {plan.isActive ? (
              <span className="flex items-center text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                <Check className="w-3 h-3 mr-1" />
                Active
              </span>
            ) : (
              <span className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                <X className="w-3 h-3 mr-1" />
                Inactive
              </span>
            )}
          </div>
          <p className="text-sm text-gray-600">{plan.description}</p>
        </div>

        {/* Pricing */}
        <div className="border-t border-b border-gray-200 py-4">
          <div className="flex items-baseline">
            <span className="text-3xl font-bold text-primary">{formatCurrency(plan.amount)}</span>
            <span className="text-gray-600 ml-2">/{plan.billingCycle === 'monthly' ? 'month' : 'year'}</span>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-2">
          {plan.features.map((feature, index) => (
            <div key={index} className="flex items-start text-sm">
              <Check className="w-4 h-4 text-primary mt-0.5 mr-2 flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <Button variant="outline" size="sm" className="flex-1">
            <Edit2 className="w-3 h-3 mr-1" />
            Edit
          </Button>
          <Button variant="outline" size="sm" className="text-error border-error hover:bg-error hover:text-white">
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
