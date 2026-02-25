import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Badge, getStatusBadgeVariant } from '../../components/ui/Badge';
import { SearchInput } from '../../components/ui/SearchInput';
import { Select } from '../../components/ui/Select';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { trainersService } from '../../services/trainers';
import { Trainer } from '../../types';
import { formatDate } from '../../utils/format';
import { useDebounce } from '../../hooks/useDebounce';
import toast from 'react-hot-toast';

export const TrainersList: React.FC = () => {
  const navigate = useNavigate();
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    fetchTrainers();
  }, [debouncedSearch, statusFilter, page]);

  const fetchTrainers = async () => {
    try {
      setLoading(true);
      const params: any = { page, limit: 10 };
      if (debouncedSearch) params.search = debouncedSearch;
      if (statusFilter !== 'all') params.status = statusFilter;

      const response = await trainersService.getAll(params);
      setTrainers(response.data);
      setTotalPages(response.pagination.totalPages);
    } catch (error) {
      toast.error('Failed to load trainers');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Name',
      sortable: true,
    },
    {
      key: 'email',
      header: 'Email',
    },
    {
      key: 'phone',
      header: 'Phone',
    },
    {
      key: 'specialization',
      header: 'Specialization',
      render: (trainer: Trainer) => (
        <div className="flex flex-wrap gap-1">
          {trainer.specialization.slice(0, 2).map((spec) => (
            <Badge key={spec} size="sm">
              {spec}
            </Badge>
          ))}
          {trainer.specialization.length > 2 && (
            <Badge size="sm" variant="info">
              +{trainer.specialization.length - 2}
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (trainer: Trainer) => (
        <Badge variant={getStatusBadgeVariant(trainer.status)}>
          {trainer.status}
        </Badge>
      ),
    },
    {
      key: 'joiningDate',
      header: 'Joining Date',
      render: (trainer: Trainer) => formatDate(trainer.joiningDate),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Trainers</h1>
          <p className="text-gray-600 mt-1">Manage your training staff</p>
        </div>
        <Button onClick={() => navigate('/trainers/new')}>
          <Plus className="w-4 h-4 mr-2" />
          Add Trainer
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          <SearchInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search trainers..."
            className="flex-1"
          />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
            ]}
            className="md:w-48"
          />
        </div>
      </Card>

      {/* Table */}
      <Card padding="none">
        {loading ? (
          <LoadingSpinner />
        ) : trainers.length === 0 ? (
          <EmptyState
            title="No trainers found"
            description="Get started by adding your first trainer"
            actionLabel="Add Trainer"
            onAction={() => navigate('/trainers/new')}
          />
        ) : (
          <>
            <Table
              columns={columns}
              data={trainers}
              onRowClick={(trainer) => navigate(`/trainers/${trainer.id || trainer._id}`)}
            />
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                >
                  Previous
                </Button>
                <span className="text-sm text-gray-600">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  );
};
