// User and Auth Types
export interface User {
  uid: string;
  email: string;
  displayName?: string;
  role?: 'admin' | 'manager';
}

// Trainer Types
export interface Trainer {
  id: string;
  _id?: string; // Deprecated: use id instead
  name: string;
  email: string;
  phone: string;
  specialization: string[];
  specializations?: string[];
  status: 'active' | 'inactive';
  joiningDate: string;
  totalTrainees?: number;
  totalEarnings?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TrainerFormData {
  name: string;
  email: string;
  phone: string;
  specialization: string[];
  status: 'active' | 'inactive';
  joiningDate: string;
}

// Trainee Types
export interface Trainee {
  id: string;
  _id?: string; // Deprecated: use id instead
  name: string;
  email: string;
  phone: string;
  parentName?: string;
  parentPhone?: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  status: 'active' | 'inactive' | 'graduated';
  joiningDate: string;
  course: string;
  batchNumber?: string;
  currentTrainer?: string | Trainer;
  assignedTrainer?: string | Trainer;
  sport?: string;
  ageBracket?: string;
  plan?: string;
  monthlyFee?: number;
  notes?: string;
  feeStructure: {
    amount: number;
    frequency: 'monthly' | 'quarterly' | 'yearly';
    dueDate: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface TraineeFormData {
  name: string;
  email: string;
  phone: string;
  parentName?: string;
  parentPhone?: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  status: 'active' | 'inactive' | 'graduated';
  joiningDate: string;
  course: string;
  batchNumber?: string;
  currentTrainer?: string;
  feeStructure: {
    amount: number;
    frequency: 'monthly' | 'quarterly' | 'yearly';
    dueDate: number;
  };
}

// Invoice Types
export interface InvoiceLineItem {
  description: string;
  amount: number;
  quantity: number;
}

export interface Invoice {
  id: string;
  _id?: string; // Deprecated: use id instead
  invoiceNumber: string;
  trainee: string | Trainee;
  amount: number;
  totalAmount?: number;
  dueDate: string;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled';
  lineItems: InvoiceLineItem[];
  generatedDate: string;
  issueDate?: string;
  paymentLink?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceFormData {
  trainee: string;
  amount: number;
  dueDate: string;
  lineItems: InvoiceLineItem[];
  notes?: string;
}

// Payment Types
export interface Payment {
  id: string;
  _id?: string; // Deprecated: use id instead
  invoice: string | Invoice;
  trainee: string | Trainee;
  amount: number;
  paymentDate: string;
  paymentMethod: 'cash' | 'upi' | 'card' | 'bank_transfer' | 'razorpay';
  transactionId?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  status: 'success' | 'failed' | 'pending';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentFormData {
  invoice: string;
  trainee: string;
  amount: number;
  paymentDate: string;
  paymentMethod: 'cash' | 'upi' | 'card' | 'bank_transfer' | 'razorpay';
  transactionId?: string;
  notes?: string;
}

// Assignment Types
export interface Assignment {
  _id: string;
  trainee: string | Trainee;
  trainer: string | Trainer;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AssignmentFormData {
  trainee: string;
  trainer: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed';
  notes?: string;
}

// Task Types
export interface Task {
  _id: string;
  title: string;
  description?: string;
  assignedTo?: string | Trainer;
  assignedBy: string;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  relatedEntity?: {
    entityType: 'trainee' | 'trainer' | 'invoice';
    entityId: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface TaskFormData {
  title: string;
  description?: string;
  assignedTo?: string;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  relatedEntity?: {
    entityType: 'trainee' | 'trainer' | 'invoice';
    entityId: string;
  };
}

// Session Types
export interface Session {
  _id: string;
  trainer: string | Trainer;
  trainee: string | Trainee;
  date: string;
  duration: number;
  topic?: string;
  notes?: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

// Audit Log Types
export interface AuditLog {
  _id: string;
  user: string;
  action: string;
  entityType: string;
  entityId?: string;
  changes?: Record<string, any>;
  ipAddress?: string;
  timestamp: string;
  createdAt: string;
}

// Analytics Types
export interface RevenueData {
  month: string;
  revenue: number;
  payments: number;
}

export interface AnalyticsOverview {
  totalRevenue: number;
  totalPending: number;
  totalOverdue: number;
  activeTrainees: number;
  activeTrainers: number;
  revenueGrowth: number;
  recentPayments: Payment[];
  revenueByMonth: RevenueData[];
}

export interface TrainerPerformance {
  trainer: Trainer;
  totalTrainees: number;
  totalSessions: number;
  totalRevenue: number;
  averageRating?: number;
}

export interface TraineePerformance {
  trainee: Trainee;
  totalSessions: number;
  attendanceRate: number;
  totalPaid: number;
  totalPending: number;
}

// Settings Types
export interface AcademySettings {
  name: string;
  email: string;
  phone: string;
  address: string;
  logo?: string;
  emailSettings: {
    smtpHost: string;
    smtpPort: number;
    smtpUser: string;
    smtpPassword: string;
    fromEmail: string;
    fromName: string;
  };
  razorpaySettings: {
    keyId: string;
    keySecret: string;
    enabled: boolean;
  };
}

// System Health Types
export interface Camera {
  _id: string;
  name: string;
  location: string;
  zone: string;
  status: 'online' | 'offline' | 'error';
  streamUrl?: string;
  lastOnline: string;
  uptime: number; // percentage
  resolution: string;
  fps: number;
  issues?: string[];
}

export interface Zone {
  _id: string;
  name: string;
  camerasCount: number;
  coveragePercentage: number;
  status: 'full' | 'partial' | 'none';
  gaps?: string[];
}

export interface SupportTicket {
  _id: string;
  ticketNumber: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  category: 'camera' | 'system' | 'network' | 'other';
  createdBy: string;
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  resolution?: string;
}

export interface SupportTicketFormData {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: 'camera' | 'system' | 'network' | 'other';
}

// Incident & Safety Types
export interface Incident {
  _id: string;
  incidentId: string; // Auto-generated ID like INC-2024-001
  dateTime: string;
  location: string;
  zone: string;
  incidentType: 'injury' | 'equipment' | 'safety' | 'behavioral' | 'other';
  severity: 'minor' | 'moderate' | 'major' | 'critical';
  involvedParties: {
    name: string;
    role: 'trainee' | 'trainer' | 'staff' | 'visitor';
    contactInfo?: string;
  }[];
  description: string;
  immediateAction: string;
  witnessDetails?: string;
  followUpRequired: boolean;
  followUpNotes?: string;
  status: 'reported' | 'investigating' | 'resolved' | 'closed';
  reportedBy: string;
  assignedTo?: string;
  resolvedAt?: string;
  attachments?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface IncidentFormData {
  dateTime: string;
  location: string;
  zone: string;
  incidentType: 'injury' | 'equipment' | 'safety' | 'behavioral' | 'other';
  severity: 'minor' | 'moderate' | 'major' | 'critical';
  involvedParties: {
    name: string;
    role: 'trainee' | 'trainer' | 'staff' | 'visitor';
    contactInfo?: string;
  }[];
  description: string;
  immediateAction: string;
  witnessDetails?: string;
  followUpRequired: boolean;
  followUpNotes?: string;
}

// Promotion Types
export interface Promotion {
  _id: string;
  title: string;
  description?: string;
  imageUrl: string;
  linkUrl: string;
  validFrom: string;
  validUntil: string;
  status: 'draft' | 'active' | 'inactive' | 'expired';
  analytics: {
    views: number;
    clicks: number;
    ctr: number; // Click-through rate
  };
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface PromotionFormData {
  title: string;
  description?: string;
  imageUrl: string;
  linkUrl: string;
  validFrom: string;
  validUntil: string;
  status: 'draft' | 'active' | 'inactive';
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ErrorResponse {
  success: false;
  error: string;
  message: string;
}
