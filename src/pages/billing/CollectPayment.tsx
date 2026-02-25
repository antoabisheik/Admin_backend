import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Smartphone, Building2, Banknote, Check } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { invoicesService } from '../../services/invoices';
import { paymentsService } from '../../services/payments';
import { Invoice } from '../../types';
import { formatCurrency, formatDate } from '../../utils/format';
import toast from 'react-hot-toast';

type PaymentMethod = 'card' | 'upi' | 'netbanking' | 'cash';

interface BillingAddress {
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

interface CardDetails {
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  cardholderName: string;
}

interface PaymentFormData {
  invoiceId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  cardDetails?: CardDetails;
  upiId?: string;
  bankName?: string;
  accountHolderName?: string;
  cashAmount?: number;
  referenceNumber?: string;
  billingAddress: BillingAddress;
  notes: string;
}

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

const POPULAR_BANKS = [
  'State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank',
  'Punjab National Bank', 'Bank of Baroda', 'Canara Bank', 'Union Bank of India',
  'Bank of India', 'IndusInd Bank', 'IDFC First Bank', 'Yes Bank', 'Federal Bank'
];

export const CollectPayment: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loadingInvoices, setLoadingInvoices] = useState(true);
  const [pendingInvoices, setPendingInvoices] = useState<Invoice[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentId, setPaymentId] = useState<string>('');

  const [formData, setFormData] = useState<PaymentFormData>({
    invoiceId: '',
    amount: 0,
    paymentMethod: 'card',
    cardDetails: {
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      cardholderName: '',
    },
    upiId: '',
    bankName: '',
    accountHolderName: '',
    cashAmount: 0,
    referenceNumber: '',
    billingAddress: {
      name: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
    },
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchPendingInvoices();
  }, []);

  const fetchPendingInvoices = async () => {
    try {
      setLoadingInvoices(true);
      const response = await invoicesService.getAll({ status: 'pending,overdue' });
      setPendingInvoices(response.data || []);
    } catch (error) {
      toast.error('Failed to load pending invoices');
    } finally {
      setLoadingInvoices(false);
    }
  };

  const handleInvoiceSelect = (invoiceId: string) => {
    const invoice = pendingInvoices.find((inv) => (inv.id || inv._id) === invoiceId);
    if (invoice) {
      setSelectedInvoice(invoice);
      const invId = invoice.id || invoice._id || '';
      setFormData((prev) => ({
        ...prev,
        invoiceId: invId,
        amount: invoice.amount || (invoice as any).finalAmount || 0,
      }));
    }
  };

  const detectCardBrand = (cardNumber: string): string => {
    const cleaned = cardNumber.replace(/\s/g, '');
    if (/^4/.test(cleaned)) return 'Visa';
    if (/^5[1-5]/.test(cleaned)) return 'Mastercard';
    if (/^3[47]/.test(cleaned)) return 'American Express';
    if (/^6(?:011|5)/.test(cleaned)) return 'Discover';
    if (/^(?:2131|1800|35)/.test(cleaned)) return 'JCB';
    if (/^(6062|60|82)/.test(cleaned)) return 'RuPay';
    return 'Unknown';
  };

  const luhnCheck = (cardNumber: string): boolean => {
    const cleaned = cardNumber.replace(/\s/g, '');
    if (!/^\d+$/.test(cleaned)) return false;

    let sum = 0;
    let isEven = false;

    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned[i], 10);

      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }

      sum += digit;
      isEven = !isEven;
    }

    return sum % 10 === 0;
  };

  const formatCardNumber = (value: string): string => {
    const cleaned = value.replace(/\D/g, '');
    const formatted = cleaned.match(/.{1,4}/g);
    return formatted ? formatted.join(' ') : cleaned;
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.invoiceId) {
      newErrors.invoice = 'Please select an invoice';
    }

    // Payment method specific validation
    if (paymentMethod === 'card') {
      const cardNumber = formData.cardDetails?.cardNumber.replace(/\s/g, '') || '';
      if (!cardNumber) {
        newErrors.cardNumber = 'Card number is required';
      } else if (!luhnCheck(cardNumber)) {
        newErrors.cardNumber = 'Invalid card number';
      }

      if (!formData.cardDetails?.expiryMonth) {
        newErrors.expiryMonth = 'Expiry month is required';
      }
      if (!formData.cardDetails?.expiryYear) {
        newErrors.expiryYear = 'Expiry year is required';
      } else {
        const year = parseInt(formData.cardDetails.expiryYear);
        const month = parseInt(formData.cardDetails?.expiryMonth || '0');
        const currentYear = new Date().getFullYear();
        const currentMonth = new Date().getMonth() + 1;

        if (year < currentYear || (year === currentYear && month < currentMonth)) {
          newErrors.expiryYear = 'Card has expired';
        }
      }

      const cvv = formData.cardDetails?.cvv || '';
      if (!cvv) {
        newErrors.cvv = 'CVV is required';
      } else if (cvv.length < 3 || cvv.length > 4) {
        newErrors.cvv = 'CVV must be 3 or 4 digits';
      }

      if (!formData.cardDetails?.cardholderName) {
        newErrors.cardholderName = 'Cardholder name is required';
      }
    }

    if (paymentMethod === 'upi') {
      const upiId = formData.upiId || '';
      if (!upiId) {
        newErrors.upiId = 'UPI ID is required';
      } else if (!/^[\w.-]+@[\w.-]+$/.test(upiId)) {
        newErrors.upiId = 'Invalid UPI ID format (e.g., name@bank)';
      }
    }

    if (paymentMethod === 'netbanking') {
      if (!formData.bankName) {
        newErrors.bankName = 'Bank name is required';
      }
      if (!formData.accountHolderName) {
        newErrors.accountHolderName = 'Account holder name is required';
      }
    }

    if (paymentMethod === 'cash') {
      if (!formData.cashAmount || formData.cashAmount <= 0) {
        newErrors.cashAmount = 'Cash amount is required';
      }
    }

    // Billing address validation
    if (!formData.billingAddress.name) {
      newErrors.billingName = 'Name is required';
    }
    if (!formData.billingAddress.address) {
      newErrors.billingAddress = 'Address is required';
    }
    if (!formData.billingAddress.city) {
      newErrors.billingCity = 'City is required';
    }
    if (!formData.billingAddress.state) {
      newErrors.billingState = 'State is required';
    }

    const pincode = formData.billingAddress.pincode;
    if (!pincode) {
      newErrors.billingPincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(pincode)) {
      newErrors.billingPincode = 'Pincode must be 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix validation errors');
      return;
    }

    try {
      setLoading(true);

      // Prepare payment data based on method
      const paymentData: any = {
        invoice: formData.invoiceId,
        trainee: selectedInvoice?.trainee,
        amount: formData.amount,
        paymentMethod: paymentMethod,
        paymentDate: new Date().toISOString(),
        status: 'success',
        notes: formData.notes,
      };

      if (paymentMethod === 'card') {
        const cardNumber = formData.cardDetails?.cardNumber.replace(/\s/g, '') || '';
        paymentData.transactionId = `card_${Date.now()}`;
        paymentData.cardLast4 = cardNumber.slice(-4);
        paymentData.cardBrand = detectCardBrand(cardNumber);
      } else if (paymentMethod === 'upi') {
        paymentData.transactionId = `upi_${Date.now()}`;
        paymentData.upiId = formData.upiId;
      } else if (paymentMethod === 'netbanking') {
        paymentData.transactionId = `nb_${Date.now()}`;
        paymentData.bankName = formData.bankName;
      } else if (paymentMethod === 'cash') {
        paymentData.transactionId = formData.referenceNumber || `cash_${Date.now()}`;
        paymentData.cashAmount = formData.cashAmount;
      }

      // Add billing address to payment metadata (if backend supports it)
      paymentData.billingAddress = formData.billingAddress;

      const response = await paymentsService.create(paymentData);
      setPaymentId(response.data._id || response.data.id);
      setShowSuccess(true);
      toast.success('Payment collected successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to collect payment');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setShowSuccess(false);
    setPaymentId('');
    setSelectedInvoice(null);
    setFormData({
      invoiceId: '',
      amount: 0,
      paymentMethod: 'card',
      cardDetails: {
        cardNumber: '',
        expiryMonth: '',
        expiryYear: '',
        cvv: '',
        cardholderName: '',
      },
      upiId: '',
      bankName: '',
      accountHolderName: '',
      cashAmount: 0,
      referenceNumber: '',
      billingAddress: {
        name: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
      },
      notes: '',
    });
    setErrors({});
    fetchPendingInvoices();
  };

  if (showSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Collected Successfully!</h2>
            <p className="text-gray-600 mb-6">
              Payment ID: <span className="font-mono">{paymentId}</span>
            </p>

            <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left max-w-md mx-auto">
              <h3 className="font-semibold mb-4">Receipt Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Invoice:</span>
                  <span className="font-medium">{selectedInvoice?.invoiceNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Trainee:</span>
                  <span className="font-medium">
                    {typeof selectedInvoice?.trainee === 'object'
                      ? selectedInvoice.trainee.name
                      : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-medium">{formatCurrency(formData.amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="font-medium capitalize">{paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{formatDate(new Date().toISOString())}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <Button onClick={handleReset}>
                Collect Another Payment
              </Button>
              <Button variant="outline" onClick={() => navigate('/billing/payments')}>
                View Payments
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate('/billing/invoices')}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Invoices
        </Button>
        <h1 className="text-2xl font-bold text-gray-900">Collect Payment</h1>
        <p className="text-gray-600 mt-1">Manually record a payment for an invoice</p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-3xl">
        {/* Step 1: Select Invoice */}
        <Card className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Step 1: Select Invoice</h2>

          {loadingInvoices ? (
            <LoadingSpinner />
          ) : (
            <>
              <Select
                value={formData.invoiceId}
                onChange={(e) => handleInvoiceSelect(e.target.value)}
                error={errors.invoice}
                required
              >
                <option value="">Select a pending or overdue invoice...</option>
                {pendingInvoices.map((invoice) => {
                  const invoiceId = invoice.id || invoice._id || '';
                  const invoiceNum = invoice.invoiceNumber || `INV-${invoiceId.substring(0, 8).toUpperCase()}`;
                  const traineeName = typeof invoice.trainee === 'object' ? invoice.trainee?.name : 'N/A';
                  const amount = invoice.amount || (invoice as any).finalAmount || 0;
                  return (
                    <option key={invoiceId} value={invoiceId}>
                      {invoiceNum} - {traineeName} - {formatCurrency(amount)} ({invoice.status})
                    </option>
                  );
                })}
              </Select>

              {selectedInvoice && (
                <div className="mt-4 bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold mb-3">Selected Invoice Details</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-600">Invoice #:</span>
                      <span className="ml-2 font-medium">{selectedInvoice.invoiceNumber}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Trainee:</span>
                      <span className="ml-2 font-medium">
                        {typeof selectedInvoice.trainee === 'object'
                          ? selectedInvoice.trainee.name
                          : 'N/A'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Amount:</span>
                      <span className="ml-2 font-medium">{formatCurrency(selectedInvoice.amount)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Due Date:</span>
                      <span className="ml-2 font-medium">{formatDate(selectedInvoice.dueDate)}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-600">Status:</span>
                      <span className={`ml-2 font-medium ${
                        selectedInvoice.status === 'overdue' ? 'text-red-600' : 'text-yellow-600'
                      }`}>
                        {selectedInvoice.status}
                        {selectedInvoice.status === 'overdue' && (
                          <span className="ml-1 text-xs">
                            (Overdue)
                          </span>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </Card>

        {/* Step 2: Payment Method */}
        {selectedInvoice && (
          <>
            <Card className="mb-6">
              <h2 className="text-lg font-semibold mb-4">Step 2: Payment Method</h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    paymentMethod === 'card'
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <CreditCard className={`w-6 h-6 mx-auto mb-2 ${
                    paymentMethod === 'card' ? 'text-primary-600' : 'text-gray-400'
                  }`} />
                  <span className="text-sm font-medium">Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    paymentMethod === 'upi'
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Smartphone className={`w-6 h-6 mx-auto mb-2 ${
                    paymentMethod === 'upi' ? 'text-primary-600' : 'text-gray-400'
                  }`} />
                  <span className="text-sm font-medium">UPI</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    paymentMethod === 'netbanking'
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Building2 className={`w-6 h-6 mx-auto mb-2 ${
                    paymentMethod === 'netbanking' ? 'text-primary-600' : 'text-gray-400'
                  }`} />
                  <span className="text-sm font-medium">Net Banking</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    paymentMethod === 'cash'
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Banknote className={`w-6 h-6 mx-auto mb-2 ${
                    paymentMethod === 'cash' ? 'text-primary-600' : 'text-gray-400'
                  }`} />
                  <span className="text-sm font-medium">Cash</span>
                </button>
              </div>
            </Card>

            {/* Step 3: Payment Details */}
            <Card className="mb-6">
              <h2 className="text-lg font-semibold mb-4">Step 3: Payment Details</h2>

              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <Input
                    label="Card Number"
                    value={formData.cardDetails?.cardNumber || ''}
                    onChange={(e) => {
                      const formatted = formatCardNumber(e.target.value);
                      setFormData((prev) => ({
                        ...prev,
                        cardDetails: { ...prev.cardDetails!, cardNumber: formatted },
                      }));
                    }}
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                    error={errors.cardNumber}
                    required
                  />
                  {formData.cardDetails?.cardNumber && (
                    <p className="text-sm text-gray-600">
                      Card Brand: <span className="font-medium">
                        {detectCardBrand(formData.cardDetails.cardNumber)}
                      </span>
                    </p>
                  )}

                  <div className="grid grid-cols-3 gap-4">
                    <Select
                      label="Expiry Month"
                      value={formData.cardDetails?.expiryMonth || ''}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          cardDetails: { ...prev.cardDetails!, expiryMonth: e.target.value },
                        }))
                      }
                      error={errors.expiryMonth}
                      required
                    >
                      <option value="">MM</option>
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                        <option key={month} value={month.toString().padStart(2, '0')}>
                          {month.toString().padStart(2, '0')}
                        </option>
                      ))}
                    </Select>

                    <Select
                      label="Expiry Year"
                      value={formData.cardDetails?.expiryYear || ''}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          cardDetails: { ...prev.cardDetails!, expiryYear: e.target.value },
                        }))
                      }
                      error={errors.expiryYear}
                      required
                    >
                      <option value="">YYYY</option>
                      {Array.from({ length: 15 }, (_, i) => new Date().getFullYear() + i).map((year) => (
                        <option key={year} value={year.toString()}>
                          {year}
                        </option>
                      ))}
                    </Select>

                    <Input
                      label="CVV"
                      type="password"
                      value={formData.cardDetails?.cvv || ''}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          cardDetails: {
                            ...prev.cardDetails!,
                            cvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                          },
                        }))
                      }
                      placeholder="123"
                      maxLength={4}
                      error={errors.cvv}
                      required
                    />
                  </div>

                  <Input
                    label="Cardholder Name"
                    value={formData.cardDetails?.cardholderName || ''}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        cardDetails: { ...prev.cardDetails!, cardholderName: e.target.value },
                      }))
                    }
                    placeholder="Name as on card"
                    error={errors.cardholderName}
                    required
                  />
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="space-y-4">
                  <Input
                    label="UPI ID"
                    value={formData.upiId || ''}
                    onChange={(e) => setFormData((prev) => ({ ...prev, upiId: e.target.value }))}
                    placeholder="name@bank"
                    error={errors.upiId}
                    helper="Enter UPI ID in format: name@bankhandle"
                    required
                  />
                </div>
              )}

              {paymentMethod === 'netbanking' && (
                <div className="space-y-4">
                  <Select
                    label="Bank Name"
                    value={formData.bankName || ''}
                    onChange={(e) => setFormData((prev) => ({ ...prev, bankName: e.target.value }))}
                    error={errors.bankName}
                    required
                  >
                    <option value="">Select bank...</option>
                    {POPULAR_BANKS.map((bank) => (
                      <option key={bank} value={bank}>
                        {bank}
                      </option>
                    ))}
                  </Select>

                  <Input
                    label="Account Holder Name"
                    value={formData.accountHolderName || ''}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, accountHolderName: e.target.value }))
                    }
                    placeholder="Account holder name"
                    error={errors.accountHolderName}
                    required
                  />
                </div>
              )}

              {paymentMethod === 'cash' && (
                <div className="space-y-4">
                  <Input
                    label="Cash Amount Received"
                    type="number"
                    value={formData.cashAmount || ''}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, cashAmount: parseFloat(e.target.value) }))
                    }
                    placeholder="Amount"
                    error={errors.cashAmount}
                    required
                  />

                  <Input
                    label="Reference/Receipt Number (Optional)"
                    value={formData.referenceNumber || ''}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, referenceNumber: e.target.value }))
                    }
                    placeholder="Receipt number"
                  />
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-semibold mb-4">Billing Address</h3>
                <div className="space-y-4">
                  <Input
                    label="Full Name"
                    value={formData.billingAddress.name}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        billingAddress: { ...prev.billingAddress, name: e.target.value },
                      }))
                    }
                    error={errors.billingName}
                    required
                  />

                  <Input
                    label="Address"
                    value={formData.billingAddress.address}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        billingAddress: { ...prev.billingAddress, address: e.target.value },
                      }))
                    }
                    error={errors.billingAddress}
                    required
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="City"
                      value={formData.billingAddress.city}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          billingAddress: { ...prev.billingAddress, city: e.target.value },
                        }))
                      }
                      error={errors.billingCity}
                      required
                    />

                    <Select
                      label="State"
                      value={formData.billingAddress.state}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          billingAddress: { ...prev.billingAddress, state: e.target.value },
                        }))
                      }
                      error={errors.billingState}
                      required
                    >
                      <option value="">Select state...</option>
                      {INDIAN_STATES.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <Input
                    label="Pincode"
                    value={formData.billingAddress.pincode}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        billingAddress: {
                          ...prev.billingAddress,
                          pincode: e.target.value.replace(/\D/g, '').slice(0, 6),
                        },
                      }))
                    }
                    placeholder="6-digit pincode"
                    maxLength={6}
                    error={errors.billingPincode}
                    required
                  />
                </div>
              </div>

              <div className="mt-6">
                <Input
                  label="Notes (Optional)"
                  value={formData.notes}
                  onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder="Add any additional notes..."
                />
              </div>
            </Card>

            {/* Submit */}
            <div className="flex gap-3">
              <Button type="submit" loading={loading} className="flex-1">
                Collect Payment - {formatCurrency(formData.amount)}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/billing/invoices')}
              >
                Cancel
              </Button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};
