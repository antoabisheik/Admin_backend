import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Send, FileText } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Badge, getStatusBadgeVariant } from '../../components/ui/Badge';
import { SearchInput } from '../../components/ui/SearchInput';
import { Select } from '../../components/ui/Select';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { Modal } from '../../components/ui/Modal';
import { invoicesService } from '../../services/invoices';
import { Invoice } from '../../types';
import { formatDate, formatCurrency } from '../../utils/format';
import { useDebounce } from '../../hooks/useDebounce';
import toast from 'react-hot-toast';

export const InvoicesList: React.FC = () => {
  const navigate = useNavigate();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [bulkGenerating, setBulkGenerating] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    fetchInvoices();
  }, [debouncedSearch, statusFilter, page]);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const params: any = { page, limit: 10 };
      if (statusFilter !== 'all') params.status = statusFilter;

      const response = await invoicesService.getAll(params);
      setInvoices(response.data || []);
      setTotalPages(response.pagination?.totalPages || 1);
    } catch (error) {
      toast.error('Failed to load invoices');
    } finally {
      setLoading(false);
    }
  };

  const handleSendEmail = async (invoiceId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await invoicesService.sendEmail(invoiceId);
      toast.success('Invoice email sent successfully');
    } catch (error) {
      toast.error('Failed to send invoice email');
    }
  };

  const handleBulkGenerate = async () => {
    try {
      setBulkGenerating(true);
      // In real implementation, this would call an API endpoint
      // to generate invoices for all active trainees
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success('Bulk invoices generated successfully');
      setShowBulkModal(false);
      fetchInvoices();
    } catch (error) {
      toast.error('Failed to generate bulk invoices');
    } finally {
      setBulkGenerating(false);
    }
  };

  const columns = [
    {
      key: 'invoiceNumber',
      header: 'Invoice #',
      sortable: true,
      render: (invoice: Invoice) => invoice.invoiceNumber || `INV-${(invoice.id || invoice._id || '').substring(0, 8).toUpperCase()}`,
    },
    {
      key: 'trainee',
      header: 'Trainee',
      render: (invoice: Invoice) =>
        typeof invoice.trainee === 'object' ? invoice.trainee?.name : 'N/A',
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (invoice: Invoice) => formatCurrency(invoice.amount || (invoice as any).finalAmount || 0),
    },
    {
      key: 'dueDate',
      header: 'Due Date',
      render: (invoice: Invoice) => formatDate(invoice.dueDate),
    },
    {
      key: 'status',
      header: 'Status',
      render: (invoice: Invoice) => (
        <Badge variant={getStatusBadgeVariant(invoice.status)}>
          {invoice.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (invoice: Invoice) => {
        const invoiceId = invoice.id || invoice._id || '';
        return (
          <Button
            size="sm"
            variant="ghost"
            onClick={(e) => handleSendEmail(invoiceId, e)}
          >
            <Send className="w-4 h-4" />
          </Button>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
          <p className="text-gray-600 mt-1">Manage billing invoices</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="secondary" onClick={() => setShowBulkModal(true)}>
            <FileText className="w-4 h-4 mr-2" />
            Generate Batch
          </Button>
          <Button onClick={() => navigate('/billing/invoices/new')}>
            <Plus className="w-4 h-4 mr-2" />
            New Invoice
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          <SearchInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoices..."
            className="flex-1"
          />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'pending', label: 'Pending' },
              { value: 'paid', label: 'Paid' },
              { value: 'overdue', label: 'Overdue' },
              { value: 'cancelled', label: 'Cancelled' },
            ]}
            className="md:w-48"
          />
        </div>
      </Card>

      {/* Table */}
      <Card padding="none">
        {loading ? (
          <LoadingSpinner />
        ) : invoices.length === 0 ? (
          <EmptyState
            title="No invoices found"
            description="Create your first invoice or generate batch invoices"
            actionLabel="New Invoice"
            onAction={() => navigate('/billing/invoices/new')}
          />
        ) : (
          <>
            <Table
              columns={columns}
              data={invoices}
              onRowClick={(invoice) => navigate(`/billing/invoices/${invoice.id || invoice._id}`)}
            />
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

      {/* Bulk Generate Modal */}
      <Modal
        isOpen={showBulkModal}
        onClose={() => setShowBulkModal(false)}
        title="Generate Batch Invoices"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            This will generate invoices for all active trainees for the current billing period.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Preview</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Billing Period: Current Month</li>
              <li>• Active Trainees: Will generate for all active members</li>
              <li>• Due Date: 5 days from generation</li>
              <li>• Tax (GST): 18% will be applied</li>
            </ul>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="secondary"
              onClick={() => setShowBulkModal(false)}
              disabled={bulkGenerating}
            >
              Cancel
            </Button>
            <Button onClick={handleBulkGenerate} isLoading={bulkGenerating}>
              <FileText className="w-4 h-4 mr-2" />
              Generate Invoices
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
