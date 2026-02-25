import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Badge, getStatusBadgeVariant } from '../../components/ui/Badge';
import { Select } from '../../components/ui/Select';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { paymentsService } from '../../services/payments';
import { Payment } from '../../types';
import { formatDate, formatCurrency } from '../../utils/format';
import toast from 'react-hot-toast';

export const PaymentsList: React.FC = () => {
  const navigate = useNavigate();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchPayments();
  }, [statusFilter, page]);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const params: any = { page, limit: 10 };
      if (statusFilter !== 'all') params.status = statusFilter;

      const response = await paymentsService.getAll(params);
      setPayments(response.data || []);
      setTotalPages(response.pagination?.totalPages || 1);
    } catch (error) {
      toast.error('Failed to load payments');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      key: 'trainee',
      header: 'Trainee',
      render: (payment: Payment) =>
        typeof payment.trainee === 'object' ? payment.trainee?.name : 'N/A',
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (payment: Payment) => formatCurrency(payment.amount),
    },
    {
      key: 'paymentDate',
      header: 'Payment Date',
      render: (payment: Payment) => formatDate(payment.paymentDate || payment.createdAt),
    },
    {
      key: 'paymentMethod',
      header: 'Method',
      render: (payment: Payment) => {
        const method = payment.paymentMethod || (payment as any).method || 'N/A';
        return <span className="capitalize">{method.replace('_', ' ')}</span>;
      },
    },
    {
      key: 'transactionId',
      header: 'Transaction ID',
      render: (payment: Payment) => payment.transactionId || payment.razorpayPaymentId || 'N/A',
    },
    {
      key: 'status',
      header: 'Status',
      render: (payment: Payment) => (
        <Badge variant={getStatusBadgeVariant(payment.status)}>
          {payment.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-600 mt-1">View all payment transactions</p>
        </div>
        <Button variant="secondary">
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          options={[
            { value: 'all', label: 'All Status' },
            { value: 'success', label: 'Success' },
            { value: 'pending', label: 'Pending' },
            { value: 'failed', label: 'Failed' },
          ]}
          className="md:w-48"
        />
      </Card>

      {/* Table */}
      <Card padding="none">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <Table
              columns={columns}
              data={payments}
              onRowClick={(payment) => navigate(`/billing/payments/${payment.id || payment._id}`)}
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
    </div>
  );
};
