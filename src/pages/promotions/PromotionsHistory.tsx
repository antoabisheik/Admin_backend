import React, { useEffect, useState } from 'react';
import {
  Eye,
  MousePointerClick,
  TrendingUp,
  Edit,
  Trash2,
  BarChart3,
  ExternalLink,
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { Promotion } from '../../types';
import { formatDate } from '../../utils/format';
import toast from 'react-hot-toast';

export const PromotionsHistory: React.FC = () => {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    fetchPromotions();
  }, [statusFilter]);

  const fetchPromotions = async () => {
    try {
      setLoading(true);
      // Simulate API call with mock data
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockPromotions: Promotion[] = [
        {
          _id: '1',
          title: 'Summer Special - 20% Off',
          description: 'Limited time offer for new members',
          imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800',
          linkUrl: 'https://smartanelite.com/summer-offer',
          validFrom: '2024-06-01',
          validUntil: '2024-08-31',
          status: 'active',
          analytics: {
            views: 2847,
            clicks: 342,
            ctr: 12.01,
          },
          createdBy: 'admin',
          createdAt: '2024-05-28T10:00:00Z',
          updatedAt: '2024-05-28T10:00:00Z',
        },
        {
          _id: '2',
          title: 'Elite Sports Training Program',
          description: 'Premium training with top coaches',
          imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800',
          linkUrl: 'https://smartanelite.com/elite-program',
          validFrom: '2024-05-15',
          validUntil: '2024-12-31',
          status: 'active',
          analytics: {
            views: 5123,
            clicks: 789,
            ctr: 15.4,
          },
          createdBy: 'admin',
          createdAt: '2024-05-10T14:30:00Z',
          updatedAt: '2024-05-10T14:30:00Z',
        },
        {
          _id: '3',
          title: 'Yoga & Wellness Package',
          description: 'Mind and body transformation',
          imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
          linkUrl: 'https://smartanelite.com/yoga-package',
          validFrom: '2024-04-01',
          validUntil: '2024-05-31',
          status: 'expired',
          analytics: {
            views: 1892,
            clicks: 187,
            ctr: 9.88,
          },
          createdBy: 'admin',
          createdAt: '2024-03-25T09:00:00Z',
          updatedAt: '2024-04-01T09:00:00Z',
        },
        {
          _id: '4',
          title: 'Refer a Friend - Get ₹500',
          description: 'Referral program draft',
          imageUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800',
          linkUrl: 'https://smartanelite.com/referral',
          validFrom: '2024-07-01',
          validUntil: '2024-12-31',
          status: 'draft',
          analytics: {
            views: 0,
            clicks: 0,
            ctr: 0,
          },
          createdBy: 'admin',
          createdAt: '2024-05-20T11:15:00Z',
          updatedAt: '2024-05-20T11:15:00Z',
        },
        {
          _id: '5',
          title: 'Corporate Wellness Program',
          description: 'B2B offering for companies',
          imageUrl: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800',
          linkUrl: 'https://smartanelite.com/corporate',
          validFrom: '2024-03-01',
          validUntil: '2024-04-30',
          status: 'inactive',
          analytics: {
            views: 687,
            clicks: 52,
            ctr: 7.57,
          },
          createdBy: 'admin',
          createdAt: '2024-02-28T16:00:00Z',
          updatedAt: '2024-03-15T10:30:00Z',
        },
      ];

      const filtered =
        statusFilter === 'all'
          ? mockPromotions
          : mockPromotions.filter((p) => p.status === statusFilter);

      setPromotions(filtered);
    } catch (error) {
      toast.error('Failed to load promotions');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this promotion?')) {
      return;
    }

    try {
      // In real implementation, call API to delete
      await new Promise((resolve) => setTimeout(resolve, 500));
      setPromotions(promotions.filter((p) => p._id !== id));
      toast.success('Promotion deleted successfully');
    } catch (error) {
      toast.error('Failed to delete promotion');
    }
  };

  const getStatusBadgeVariant = (status: Promotion['status']) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'draft':
        return 'default';
      case 'inactive':
        return 'warning';
      case 'expired':
        return 'error';
      default:
        return 'default';
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (promotions.length === 0 && statusFilter === 'all') {
    return (
      <EmptyState
        title="No promotions yet"
        description="Create your first promotion to start tracking engagement"
        actionLabel="Create Promotion"
        onAction={() => {
          // Would switch to create tab
          toast('Switch to Create Promotion tab');
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === 'active'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setStatusFilter('draft')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === 'draft'
                  ? 'bg-gray-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Draft
            </button>
            <button
              onClick={() => setStatusFilter('inactive')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === 'inactive'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Inactive
            </button>
            <button
              onClick={() => setStatusFilter('expired')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === 'expired'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Expired
            </button>
          </div>
          <p className="text-sm text-gray-600">
            {promotions.length} promotion{promotions.length !== 1 ? 's' : ''}
          </p>
        </div>
      </Card>

      {/* Promotions List */}
      {promotions.length === 0 ? (
        <Card>
          <p className="text-center text-gray-500 py-8">
            No promotions found with status: {statusFilter}
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {promotions.map((promotion) => (
            <Card key={promotion._id} padding="none">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                {/* Image Thumbnail */}
                <div className="md:col-span-3">
                  <div
                    className="h-48 md:h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${promotion.imageUrl})` }}
                  />
                </div>

                {/* Content */}
                <div className="md:col-span-6 p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {promotion.title}
                      </h3>
                      {promotion.description && (
                        <p className="text-sm text-gray-600">{promotion.description}</p>
                      )}
                    </div>
                    <Badge variant={getStatusBadgeVariant(promotion.status)}>
                      {promotion.status}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    <ExternalLink className="w-4 h-4" />
                    <a
                      href={promotion.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline truncate"
                    >
                      {promotion.linkUrl}
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Valid From:</span>{' '}
                      {formatDate(promotion.validFrom)}
                    </div>
                    <span className="text-gray-400">•</span>
                    <div>
                      <span className="font-medium">Valid Until:</span>{' '}
                      {formatDate(promotion.validUntil)}
                    </div>
                  </div>
                </div>

                {/* Analytics */}
                <div className="md:col-span-3 border-t md:border-t-0 md:border-l border-gray-200 p-6 bg-gray-50">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-4">
                    <BarChart3 className="w-4 h-4" />
                    Performance
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Eye className="w-4 h-4" />
                        <span className="text-xs">Views</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">
                        {promotion.analytics.views.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <MousePointerClick className="w-4 h-4" />
                        <span className="text-xs">Clicks</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">
                        {promotion.analytics.clicks.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-xs">CTR</span>
                      </div>
                      <p className="text-2xl font-bold text-green-600">
                        {promotion.analytics.ctr.toFixed(2)}%
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 mt-6">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => toast('Edit promotion')}
                    >
                      <Edit className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-red-600 hover:bg-red-50 border-red-200"
                      onClick={() => handleDelete(promotion._id)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
