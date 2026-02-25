# Smartan Academy Admin - Frontend

A modern, production-ready React + TypeScript admin dashboard for managing Smartan Academy operations.

## 🚀 Features

### Core Functionality
- **Dashboard**: Real-time analytics with KPI cards and revenue charts
- **Trainer Management**: Complete CRUD operations for trainers with performance tracking
- **Trainee Management**: Student lifecycle management with billing integration
- **Billing System**: Invoice generation, payment tracking, and Razorpay integration
- **Assignment Management**: Trainee-trainer assignment tracking
- **Task Management**: Kanban-style task board for daily operations
- **Reports**: Export data in CSV/PDF formats
- **Audit Logs**: Complete activity tracking and system logs
- **Settings**: Academy profile, email, and payment gateway configuration

### Technical Features
- **Authentication**: Firebase Auth integration with protected routes
- **Real-time Updates**: Live data synchronization
- **Responsive Design**: Mobile-first approach, works on all devices
- **Loading States**: Skeleton screens and loading spinners
- **Error Handling**: Toast notifications with react-hot-toast
- **Search & Filters**: Debounced search with multiple filter options
- **Pagination**: Efficient data loading
- **Type Safety**: Full TypeScript coverage
- **Modern UI**: Tailwind CSS with Smartan brand colors

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Table.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Badge.tsx
│   │   ├── Modal.tsx
│   │   ├── Tabs.tsx
│   │   ├── EmptyState.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── SearchInput.tsx
│   │   └── DatePicker.tsx
│   ├── layout/         # Layout components
│   │   ├── AppLayout.tsx
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   ├── StatsCard.tsx   # Dashboard KPI card
│   ├── RevenueChart.tsx # Revenue chart component
│   └── ProtectedRoute.tsx # Auth route wrapper
├── config/             # Configuration
│   └── firebase.ts     # Firebase initialization
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication context
├── hooks/              # Custom React hooks
│   └── useDebounce.ts  # Debounce hook
├── pages/              # Page components
│   ├── auth/
│   │   └── Login.tsx
│   ├── dashboard/
│   │   └── Dashboard.tsx
│   ├── trainers/
│   │   ├── TrainersList.tsx
│   │   ├── TrainerDetail.tsx
│   │   └── TrainerForm.tsx
│   ├── trainees/
│   │   ├── TraineesList.tsx
│   │   ├── TraineeDetail.tsx
│   │   └── TraineeForm.tsx
│   ├── billing/
│   │   ├── InvoicesList.tsx
│   │   └── PaymentsList.tsx
│   ├── assignments/
│   │   └── Assignments.tsx
│   ├── tasks/
│   │   └── TasksList.tsx
│   ├── reports/
│   │   └── Reports.tsx
│   ├── auditLogs/
│   │   └── AuditLogs.tsx
│   └── settings/
│       └── Settings.tsx
├── services/           # API services
│   ├── api.ts          # Axios instance
│   ├── trainers.ts
│   ├── trainees.ts
│   ├── invoices.ts
│   ├── payments.ts
│   ├── assignments.ts
│   ├── tasks.ts
│   ├── sessions.ts
│   ├── analytics.ts
│   └── auditLogs.ts
├── types/              # TypeScript types
│   └── index.ts        # All type definitions
├── utils/              # Utility functions
│   ├── format.ts       # Formatting utilities
│   └── download.ts     # Download utilities
├── App.tsx             # Main App component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **React Router v6** - Routing
- **Firebase Auth** - Authentication
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Headless UI** - Accessible components
- **Lucide React** - Icons
- **React Hot Toast** - Notifications
- **Recharts** - Charts & graphs
- **date-fns** - Date formatting

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Firebase project with Authentication enabled
- Backend API running (see backend README)

### Installation

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000/api

# Firebase Configuration
VITE_FIREBASE_API_KEY=your-firebase-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

3. Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 🎨 Design System

### Brand Colors

```css
Primary: #1E40AF (Blue)
Primary Hover: #1E3A8A
Primary Light: #3B82F6
Success: #10B981 (Green)
Warning: #F59E0B (Amber)
Error: #EF4444 (Red)
Gray: Multiple shades from 50-900
```

### Typography

- Font Family: Montserrat, Helvetica, Arial, sans-serif
- Weights: 300, 400, 500, 600, 700, 800

### Components

All UI components follow these principles:
- **Accessibility**: ARIA labels, keyboard navigation, proper contrast
- **Consistency**: Unified spacing, sizing, and styling
- **Flexibility**: Configurable via props
- **Type Safety**: Full TypeScript support

## 📱 Key Pages

### Dashboard
- KPI cards (Revenue, Pending, Active Trainees/Trainers)
- Revenue chart (monthly trends)
- Recent payments list
- Overdue invoices alert

### Trainers
- List view with search, filters, pagination
- Detail view with tabs (Overview, Performance)
- Create/Edit form with specialization management
- Performance metrics

### Trainees
- List view with search, filters, pagination
- Detail view with tabs (Overview, Billing)
- Create/Edit form with personal info, parent details, fee structure
- Billing information

### Billing
- **Invoices**: Generate, send email, payment links
- **Payments**: Track all transactions, export data

### Tasks
- Kanban board (Pending, In Progress, Completed)
- Quick create/edit modal
- Priority levels and due dates

### Reports
- Export center for all data types
- CSV and PDF format support
- Date range selection

## 🔐 Authentication

The app uses Firebase Authentication with email/password. All routes except `/login` are protected.

**Authentication Flow:**
1. User enters credentials on login page
2. Firebase validates and returns JWT token
3. Token stored and attached to all API requests
4. Protected routes check auth state before rendering

## 🌐 API Integration

All API calls use Axios with automatic token injection:

```typescript
// services/api.ts automatically adds Bearer token
const response = await trainersService.getAll();
```

API services are organized by resource:
- `trainersService` - Trainer CRUD + performance
- `traineesService` - Trainee CRUD + billing
- `invoicesService` - Invoice management
- `paymentsService` - Payment tracking
- `assignmentsService` - Assignment management
- `tasksService` - Task CRUD
- `analyticsService` - Dashboard & reports
- `auditLogsService` - Activity logs

## 🎯 Best Practices

### Component Structure
```tsx
// 1. Imports
import React, { useState, useEffect } from 'react';
import { Component } from './Component';

// 2. Type definitions
interface Props {
  title: string;
}

// 3. Component
export const MyComponent: React.FC<Props> = ({ title }) => {
  // 4. State
  const [data, setData] = useState([]);

  // 5. Effects
  useEffect(() => {
    fetchData();
  }, []);

  // 6. Handlers
  const handleClick = () => {
    // logic
  };

  // 7. Render
  return <div>{title}</div>;
};
```

### Error Handling
```tsx
try {
  await apiCall();
  toast.success('Success message');
} catch (error) {
  toast.error('Error message');
}
```

### Loading States
```tsx
{loading ? (
  <LoadingSpinner />
) : data.length === 0 ? (
  <EmptyState title="No data" />
) : (
  <Table data={data} />
)}
```

## 🧪 Code Quality

### TypeScript
- Strict mode enabled
- No `any` types (use proper interfaces)
- All props typed

### Linting
```bash
npm run lint
```

### Formatting
```bash
npm run format
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel --prod
```

### Netlify
```bash
netlify deploy --prod
```

### Environment Variables
Make sure to set all environment variables in your deployment platform.

## 📝 Common Tasks

### Add a new page
1. Create component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add navigation in `src/components/layout/Sidebar.tsx`

### Add a new API service
1. Define types in `src/types/index.ts`
2. Create service in `src/services/`
3. Import and use in components

### Customize theme
Edit `tailwind.config.js` colors and styles

## 🐛 Troubleshooting

### Build Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`

### API Connection Issues
- Check `VITE_API_BASE_URL` in `.env`
- Ensure backend is running
- Check browser console for CORS errors

### Authentication Issues
- Verify Firebase config in `.env`
- Check Firebase console for enabled auth methods
- Clear browser storage and try again

## 📄 License

This project is part of the Smartan Academy Admin Platform.

## 👥 Support

For issues and questions, contact the development team.

---

Built with ❤️ using React + TypeScript + Tailwind CSS
