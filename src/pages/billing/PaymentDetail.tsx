import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  Mail,
  CheckCircle,
  XCircle,
  Clock,
  CreditCard,
  Smartphone,
  Building2,
  Banknote,
  FileText,
  User,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { paymentsService } from '../../services/payments';
import { Payment, Invoice, Trainee } from '../../types';
import { formatDate, formatCurrency } from '../../utils/format';
import toast from 'react-hot-toast';

export const PaymentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [payment, setPayment] = useState<Payment | null>(null);
  const [loading, setLoading] = useState(true);
  const [sendingReceipt, setSendingReceipt] = useState(false);

  useEffect(() => {
    if (id) {
      fetchPayment();
    }
  }, [id]);

  const fetchPayment = async () => {
    try {
      setLoading(true);
      const response = await paymentsService.getById(id!);
      setPayment(response.data);
    } catch (error) {
      toast.error('Failed to load payment details');
      navigate('/billing/payments');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReceipt = () => {
    toast.success('Downloading receipt...');
    // In real implementation, generate PDF receipt
  };

  const handleSendReceipt = async () => {
    try {
      setSendingReceipt(true);
      // In real implementation, call API to send receipt email
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success('Receipt sent successfully');
    } catch (error) {
      toast.error('Failed to send receipt');
    } finally {
      setSendingReceipt(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!payment) {
    return null;
  }

  const invoice = payment.invoice as Invoice;
  const trainee = payment.trainee as Trainee;

  const getStatusIcon = () => {
    switch (payment.status) {
      case 'success':
        return <CheckCircle className="w-12 h-12 text-green-600" />;
      case 'failed':
        return <XCircle className="w-12 h-12 text-red-600" />;
      case 'pending':
        return <Clock className="w-12 h-12 text-yellow-600" />;
      default:
        return null;
    }
  };

  const getStatusBadgeVariant = () => {
    switch (payment.status) {
      case 'success':
        return 'success';
      case 'failed':
        return 'error';
      case 'pending':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getPaymentMethodIcon = () => {
    switch (payment.paymentMethod) {
      case 'card':
        return <CreditCard className="w-5 h-5" />;
      case 'upi':
        return <Smartphone className="w-5 h-5" />;
      case 'bank_transfer':
        return <Building2 className="w-5 h-5" />;
      case 'cash':
        return <Banknote className="w-5 h-5" />;
      default:
        return <CreditCard className="w-5 h-5" />;
    }
  };

  const getPaymentMethodLabel = () => {
    const labels: Record<string, string> = {
      card: 'Credit/Debit Card',
      upi: 'UPI',
      bank_transfer: 'Bank Transfer',
      cash: 'Cash',
      razorpay: 'Razorpay',
    };
    return labels[payment.paymentMethod] || payment.paymentMethod;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/billing/payments')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Payment Details</h1>
            <p className="text-gray-600 mt-1">
              Transaction ID: {payment.transactionId || payment._id}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleSendReceipt} isLoading={sendingReceipt}>
            <Mail className="w-4 h-4 mr-2" />
            Send Receipt
          </Button>
          <Button variant="secondary" onClick={handleDownloadReceipt}>
            <Download className="w-4 h-4 mr-2" />
            Download Receipt
          </Button>
        </div>
      </div>

      {/* Payment Status Overview */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0">{getStatusIcon()}</div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold text-gray-900">
                  {formatCurrency(payment.amount)}
                </h2>
                <Badge variant={getStatusBadgeVariant()} size="lg">
                  {payment.status}
                </Badge>
              </div>
              <p className="text-gray-600">
                Payment received on {formatDate(payment.paymentDate)}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end gap-2 text-gray-700 mb-2">
              {getPaymentMethodIcon()}
              <span className="font-medium">{getPaymentMethodLabel()}</span>
            </div>
            <p className="text-sm text-gray-500">Payment Method</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trainee Information */}
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Trainee Information</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <Link
                to={`/trainees/${trainee._id}`}
                className="text-base font-medium text-primary hover:underline"
              >
                {trainee.name}
              </Link>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-base text-gray-900">{trainee.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="text-base text-gray-900">{trainee.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <Badge variant={trainee.status === 'active' ? 'success' : 'default'}>
                {trainee.status}
              </Badge>
            </div>
          </div>
        </Card>

        {/* Invoice Information */}
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Invoice Information</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Invoice Number</p>
              <Link
                to={`/billing/invoices/${invoice._id}`}
                className="text-base font-medium text-primary hover:underline"
              >
                {invoice.invoiceNumber}
              </Link>
            </div>
            <div>
              <p className="text-sm text-gray-500">Invoice Amount</p>
              <p className="text-base font-semibold text-gray-900">
                {formatCurrency(invoice.totalAmount ?? 0)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Issue Date</p>
              <p className="text-base text-gray-900">{invoice.issueDate ? formatDate(invoice.issueDate as string) : 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Due Date</p>
              <p className="text-base text-gray-900">{formatDate(invoice.dueDate)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Invoice Status</p>
              <Badge
                variant={
                  invoice.status === 'paid'
                    ? 'success'
                    : invoice.status === 'overdue'
                    ? 'error'
                    : 'warning'
                }
              >
                {invoice.status}
              </Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Payment Details */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-500 mb-1">Payment ID</p>
            <p className="text-base font-mono text-gray-900">{payment._id}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Transaction ID</p>
            <p className="text-base font-mono text-gray-900">
              {payment.transactionId || 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Payment Date</p>
            <p className="text-base text-gray-900">{formatDate(payment.paymentDate)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Payment Method</p>
            <p className="text-base text-gray-900">{getPaymentMethodLabel()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Amount</p>
            <p className="text-base font-semibold text-gray-900">
              {formatCurrency(payment.amount)}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Status</p>
            <Badge variant={getStatusBadgeVariant()}>{payment.status}</Badge>
          </div>
          {payment.razorpayOrderId && (
            <div>
              <p className="text-sm text-gray-500 mb-1">Razorpay Order ID</p>
              <p className="text-base font-mono text-gray-900 text-sm">
                {payment.razorpayOrderId}
              </p>
            </div>
          )}
          {payment.razorpayPaymentId && (
            <div>
              <p className="text-sm text-gray-500 mb-1">Razorpay Payment ID</p>
              <p className="text-base font-mono text-gray-900 text-sm">
                {payment.razorpayPaymentId}
              </p>
            </div>
          )}
          {payment.notes && (
            <div className="md:col-span-2 lg:col-span-3">
              <p className="text-sm text-gray-500 mb-1">Notes</p>
              <p className="text-base text-gray-700">{payment.notes}</p>
            </div>
          )}
        </div>
      </Card>

      {/* Timeline */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Payment Received</p>
              <p className="text-sm text-gray-500">
                {formatDate(payment.paymentDate)} • Via {getPaymentMethodLabel()}
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <FileText className="w-4 h-4 text-blue-600" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Invoice Generated</p>
              <p className="text-sm text-gray-500">
                {invoice.issueDate ? formatDate(invoice.issueDate as string) : 'N/A'} • {invoice.invoiceNumber}
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-purple-600" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Record Created</p>
              <p className="text-sm text-gray-500">{formatDate(payment.createdAt)}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
