import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, FileText, X } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Badge, getStatusBadgeVariant } from '../../components/ui/Badge';
import { SearchInput } from '../../components/ui/SearchInput';
import { Select } from '../../components/ui/Select';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { Modal } from '../../components/ui/Modal';
import { traineesService } from '../../services/trainees';
import { trainersService } from '../../services/trainers';
import { Trainee, Trainer } from '../../types';
import { formatDate, formatCurrency } from '../../utils/format';
import { useDebounce } from '../../hooks/useDebounce';
import toast from 'react-hot-toast';

export const TraineesList: React.FC = () => {
  const navigate = useNavigate();
  const [trainees, setTrainees] = useState<Trainee[]>([]);
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedTrainees, setSelectedTrainees] = useState<string[]>([]);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState('');
  const [bulkActionLoading, setBulkActionLoading] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    fetchTrainees();
    fetchTrainers();
  }, [debouncedSearch, statusFilter, page]);

  const fetchTrainees = async () => {
    try {
      setLoading(true);
      const params: any = { page, limit: 10 };
      if (debouncedSearch) params.search = debouncedSearch;
      if (statusFilter !== 'all') params.status = statusFilter;

      const response = await traineesService.getAll(params);
      setTrainees(response.data);
      setTotalPages(response.pagination.totalPages);
    } catch (error) {
      toast.error('Failed to load trainees');
    } finally {
      setLoading(false);
    }
  };

  const fetchTrainers = async () => {
    try {
      const response = await trainersService.getAll({ status: 'active', limit: 100 });
      setTrainers(response.data);
    } catch (error) {
      console.error('Failed to load trainers');
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedTrainees(trainees.map((t) => t.id || t._id!));
    } else {
      setSelectedTrainees([]);
    }
  };

  const handleSelectTrainee = (traineeId: string, checked: boolean) => {
    if (checked) {
      setSelectedTrainees([...selectedTrainees, traineeId]);
    } else {
      setSelectedTrainees(selectedTrainees.filter((id) => id !== traineeId));
    }
  };

  const handleBulkAssignTrainer = async () => {
    if (!selectedTrainer) {
      toast.error('Please select a trainer');
      return;
    }

    try {
      setBulkActionLoading(true);
      // In real implementation, call API to bulk assign
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success(`Assigned ${selectedTrainees.length} trainees to trainer`);
      setShowAssignModal(false);
      setSelectedTrainees([]);
      setSelectedTrainer('');
      fetchTrainees();
    } catch (error) {
      toast.error('Failed to assign trainer');
    } finally {
      setBulkActionLoading(false);
    }
  };

  const handleBulkGenerateInvoices = async () => {
    try {
      setBulkActionLoading(true);
      // In real implementation, call API to bulk generate invoices
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success(`Generated ${selectedTrainees.length} invoices`);
      setShowInvoiceModal(false);
      setSelectedTrainees([]);
    } catch (error) {
      toast.error('Failed to generate invoices');
    } finally {
      setBulkActionLoading(false);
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
      key: 'course',
      header: 'Course',
    },
    {
      key: 'status',
      header: 'Status',
      render: (trainee: Trainee) => (
        <Badge variant={getStatusBadgeVariant(trainee.status)}>
          {trainee.status}
        </Badge>
      ),
    },
    {
      key: 'feeStructure',
      header: 'Fee',
      render: (trainee: Trainee) => (
        <span>
          {trainee.feeStructure
            ? `${formatCurrency(trainee.feeStructure.amount)}/${trainee.feeStructure.frequency}`
            : 'N/A'
          }
        </span>
      ),
    },
    {
      key: 'joiningDate',
      header: 'Joining Date',
      render: (trainee: Trainee) => formatDate(trainee.joiningDate),
    },
  ];

  const allSelected = selectedTrainees.length === trainees.length && trainees.length > 0;
  const someSelected = selectedTrainees.length > 0 && selectedTrainees.length < trainees.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Trainees</h1>
          <p className="text-gray-600 mt-1">Manage your students</p>
        </div>
        <Button onClick={() => navigate('/trainees/new')}>
          <Plus className="w-4 h-4 mr-2" />
          Add Trainee
        </Button>
      </div>

      {/* Bulk Actions Bar */}
      {selectedTrainees.length > 0 && (
        <Card className="bg-primary-50 border-primary-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <p className="text-sm font-medium text-gray-900">
                {selectedTrainees.length} trainee{selectedTrainees.length > 1 ? 's' : ''} selected
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedTrainees([])}
                className="text-gray-600"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowAssignModal(true)}>
                <Users className="w-4 h-4 mr-2" />
                Assign Trainer
              </Button>
              <Button variant="outline" size="sm" onClick={() => setShowInvoiceModal(true)}>
                <FileText className="w-4 h-4 mr-2" />
                Generate Invoices
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          <SearchInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search trainees..."
            className="flex-1"
          />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
              { value: 'graduated', label: 'Graduated' },
            ]}
            className="md:w-48"
          />
        </div>
      </Card>

      {/* Table */}
      <Card padding="none">
        {loading ? (
          <LoadingSpinner />
        ) : trainees.length === 0 ? (
          <EmptyState
            title="No trainees found"
            description="Get started by adding your first trainee"
            actionLabel="Add Trainee"
            onAction={() => navigate('/trainees/new')}
          />
        ) : (
          <>
            <Table
              columns={columns}
              data={trainees}
              onRowClick={(trainee) => navigate(`/trainees/${trainee.id || trainee._id}`)}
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

      {/* Assign Trainer Modal */}
      <Modal
        isOpen={showAssignModal}
        onClose={() => setShowAssignModal(false)}
        title="Assign Trainer"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Assign {selectedTrainees.length} trainee{selectedTrainees.length > 1 ? 's' : ''} to a trainer
          </p>
          <Select
            label="Select Trainer"
            value={selectedTrainer}
            onChange={(e) => setSelectedTrainer(e.target.value)}
            options={[
              { value: '', label: 'Select a trainer' },
              ...trainers
                .map((t) => ({
                  value: t.id || t._id || '',
                  label: `${t.name} - ${t.specialization?.[0] || ''}`,
                }))
                .filter((option) => option.value !== ''),
            ]}
            required
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowAssignModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleBulkAssignTrainer} isLoading={bulkActionLoading}>
              Assign Trainer
            </Button>
          </div>
        </div>
      </Modal>

      {/* Generate Invoices Modal */}
      <Modal
        isOpen={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
        title="Generate Invoices"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Generate invoices for {selectedTrainees.length} trainee{selectedTrainees.length > 1 ? 's' : ''}
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Invoice Details</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Billing Period: Current Month</li>
              <li>• Due Date: 5 days from generation</li>
              <li>• Tax (GST): 18% will be applied</li>
              <li>• Amount: Based on trainee's plan</li>
            </ul>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setShowInvoiceModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleBulkGenerateInvoices} isLoading={bulkActionLoading}>
              Generate Invoices
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
