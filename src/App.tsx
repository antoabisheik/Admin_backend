import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AppLayout } from './components/layout/AppLayout';

// Auth Pages
import { Login } from './pages/auth/Login';
import { ForgotPassword } from './pages/auth/ForgotPassword';

// Dashboard
import { Dashboard } from './pages/dashboard/Dashboard';

// Trainers
import { TrainersList } from './pages/trainers/TrainersList';
import { TrainerDetail } from './pages/trainers/TrainerDetail';
import { TrainerForm } from './pages/trainers/TrainerForm';

// Trainees
import { TraineesList } from './pages/trainees/TraineesList';
import { TraineeDetail } from './pages/trainees/TraineeDetail';
import { TraineeForm } from './pages/trainees/TraineeForm';

// Billing
import { PlansList } from './pages/billing/PlansList';
import { InvoicesList } from './pages/billing/InvoicesList';
import { PaymentsList } from './pages/billing/PaymentsList';
import { PaymentDetail } from './pages/billing/PaymentDetail';
import { CollectPayment } from './pages/billing/CollectPayment';

// Other Pages
import { Assignments } from './pages/assignments/Assignments';
import { TasksList } from './pages/tasks/TasksList';
import { Reports } from './pages/reports/Reports';
import { Utilization } from './pages/utilization/Utilization';
import { Equipment } from './pages/equipment/Equipment';
import { Promotions } from './pages/promotions/Promotions';
import { SystemHealth } from './pages/systemHealth/SystemHealth';
import { IncidentSafetyLog } from './pages/incidents/IncidentSafetyLog';
import { AuditLogs } from './pages/auditLogs/AuditLogs';
import { Settings } from './pages/settings/Settings';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Dashboard />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Trainers */}
          <Route
            path="/trainers"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <TrainersList />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/trainers/:id"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <TrainerDetail />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/trainers/:id/edit"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <TrainerForm />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Trainees */}
          <Route
            path="/trainees"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <TraineesList />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/trainees/:id"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <TraineeDetail />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/trainees/:id/edit"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <TraineeForm />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Utilization */}
          <Route
            path="/utilization"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Utilization />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Equipment */}
          <Route
            path="/equipment"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Equipment />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Billing */}
          <Route
            path="/billing/plans"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <PlansList />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing/invoices"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <InvoicesList />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing/payments"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <PaymentsList />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing/payments/:id"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <PaymentDetail />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing/collect-payment"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <CollectPayment />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Assignments */}
          <Route
            path="/assignments"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Assignments />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Tasks */}
          <Route
            path="/tasks"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <TasksList />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Reports */}
          <Route
            path="/reports"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Reports />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Promotions */}
          <Route
            path="/promotions"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Promotions />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/promotions/create"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Promotions defaultTab="create" />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/promotions/history"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Promotions defaultTab="history" />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* System Health */}
          <Route
            path="/system-health"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <SystemHealth />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Incident & Safety Log */}
          <Route
            path="/incidents"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <IncidentSafetyLog />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Audit Logs */}
          <Route
            path="/audit-logs"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <AuditLogs />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Settings */}
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Settings />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Catch all - redirect to dashboard */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#fff',
              color: '#374151',
              border: '1px solid #E5E7EB',
            },
            success: {
              iconTheme: {
                primary: '#10B981',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#EF4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
