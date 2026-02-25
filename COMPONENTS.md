# Component Library - Smartan Academy Admin

Complete reference for all UI components in the application.

## 🎨 UI Components

### Button

Versatile button component with multiple variants and loading state.

**Props:**
- `variant`: 'primary' | 'secondary' | 'danger' | 'ghost'
- `size`: 'sm' | 'md' | 'lg'
- `isLoading`: boolean
- All standard button HTML attributes

**Usage:**
```tsx
import { Button } from '@/components/ui/Button';

<Button variant="primary" onClick={handleClick}>
  Click Me
</Button>

<Button variant="danger" isLoading={loading}>
  Delete
</Button>
```

### Card

Container component with shadow and border.

**Props:**
- `padding`: 'none' | 'sm' | 'md' | 'lg'
- `onClick`: Optional click handler
- `className`: Additional CSS classes

**Usage:**
```tsx
import { Card } from '@/components/ui/Card';

<Card>
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>

<Card padding="none">
  <Table data={data} />
</Card>
```

### Table

Sortable table with row click support.

**Props:**
- `columns`: Array of column definitions
- `data`: Array of data objects
- `onSort`: Optional sort handler
- `sortKey`: Current sort key
- `sortDirection`: 'asc' | 'desc'
- `onRowClick`: Optional row click handler
- `emptyMessage`: Message when no data

**Column Definition:**
```tsx
{
  key: string;
  header: string;
  sortable?: boolean;
  render?: (item: T) => React.ReactNode;
}
```

**Usage:**
```tsx
import { Table } from '@/components/ui/Table';

const columns = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email' },
  {
    key: 'status',
    header: 'Status',
    render: (item) => <Badge>{item.status}</Badge>
  }
];

<Table
  columns={columns}
  data={users}
  onRowClick={(user) => navigate(`/users/${user.id}`)}
/>
```

### Input

Text input with label, error, and helper text.

**Props:**
- `label`: Input label
- `error`: Error message
- `helperText`: Help text
- All standard input HTML attributes

**Usage:**
```tsx
import { Input } from '@/components/ui/Input';

<Input
  label="Email"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={emailError}
  required
/>
```

### Select

Dropdown select with label and error state.

**Props:**
- `label`: Select label
- `error`: Error message
- `helperText`: Help text
- `options`: Array of { value, label }
- All standard select HTML attributes

**Usage:**
```tsx
import { Select } from '@/components/ui/Select';

<Select
  label="Status"
  value={status}
  onChange={(e) => setStatus(e.target.value)}
  options={[
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' }
  ]}
/>
```

### Badge

Status badge with color variants.

**Props:**
- `variant`: 'success' | 'warning' | 'error' | 'info' | 'default'
- `size`: 'sm' | 'md'
- `className`: Additional CSS classes

**Helper Function:**
```tsx
getStatusBadgeVariant(status: string)
// Maps status strings to badge variants
```

**Usage:**
```tsx
import { Badge, getStatusBadgeVariant } from '@/components/ui/Badge';

<Badge variant="success">Active</Badge>
<Badge variant="error">Overdue</Badge>
<Badge variant={getStatusBadgeVariant(status)}>
  {status}
</Badge>
```

### Modal

Dialog modal with close button.

**Props:**
- `isOpen`: boolean
- `onClose`: Close handler
- `title`: Modal title
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `children`: Modal content

**Usage:**
```tsx
import { Modal } from '@/components/ui/Modal';

const [isOpen, setIsOpen] = useState(false);

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Edit Item"
  size="lg"
>
  <form onSubmit={handleSubmit}>
    {/* Form content */}
  </form>
</Modal>
```

### Tabs

Tab navigation with content switching.

**Props:**
- `tabs`: Array of { key, label, content }
- `defaultTab`: Initial active tab key
- `onChange`: Tab change handler

**Usage:**
```tsx
import { Tabs } from '@/components/ui/Tabs';

const tabs = [
  {
    key: 'overview',
    label: 'Overview',
    content: <OverviewContent />
  },
  {
    key: 'details',
    label: 'Details',
    content: <DetailsContent />
  }
];

<Tabs tabs={tabs} defaultTab="overview" />
```

### EmptyState

Placeholder for empty data states.

**Props:**
- `title`: Main message
- `description`: Optional description
- `actionLabel`: Button label
- `onAction`: Button click handler
- `icon`: Custom icon component

**Usage:**
```tsx
import { EmptyState } from '@/components/ui/EmptyState';

<EmptyState
  title="No trainers found"
  description="Get started by adding your first trainer"
  actionLabel="Add Trainer"
  onAction={() => navigate('/trainers/new')}
/>
```

### LoadingSpinner

Animated loading indicator.

**Props:**
- `size`: 'sm' | 'md' | 'lg'
- `fullScreen`: boolean

**Usage:**
```tsx
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

{loading && <LoadingSpinner />}
{loading && <LoadingSpinner fullScreen />}
```

### SearchInput

Search input with search icon.

**Props:**
- `onSearch`: Search handler (receives value)
- All standard input HTML attributes

**Usage:**
```tsx
import { SearchInput } from '@/components/ui/SearchInput';

<SearchInput
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  placeholder="Search trainers..."
/>
```

### DatePicker

Date input with label and error state.

**Props:**
- `label`: Input label
- `error`: Error message
- `helperText`: Help text
- All standard input HTML attributes

**Usage:**
```tsx
import { DatePicker } from '@/components/ui/DatePicker';

<DatePicker
  label="Joining Date"
  value={date}
  onChange={(e) => setDate(e.target.value)}
  required
/>
```

## 🏗️ Layout Components

### AppLayout

Main layout wrapper with sidebar and header.

**Props:**
- `children`: Page content

**Usage:**
```tsx
import { AppLayout } from '@/components/layout/AppLayout';

<AppLayout>
  <YourPage />
</AppLayout>
```

### Sidebar

Navigation sidebar with menu items.

**Features:**
- Smartan logo
- Menu items with icons
- Submenu support (Billing)
- Active state highlighting

### Header

Top header with user menu and notifications.

**Features:**
- Notification bell (placeholder)
- User profile dropdown
- Logout functionality

## 📊 Feature Components

### StatsCard

KPI card for dashboard metrics.

**Props:**
- `title`: Card title
- `value`: Metric value (string | number)
- `icon`: Icon component
- `trend`: { value: number, isPositive: boolean }
- `className`: Additional CSS classes

**Usage:**
```tsx
import { StatsCard } from '@/components/StatsCard';
import { DollarSign } from 'lucide-react';

<StatsCard
  title="Total Revenue"
  value={formatCurrency(150000)}
  icon={<DollarSign className="w-6 h-6" />}
  trend={{ value: 12.5, isPositive: true }}
/>
```

### RevenueChart

Line chart for revenue visualization.

**Props:**
- `data`: Array of { month, revenue, payments }

**Usage:**
```tsx
import { RevenueChart } from '@/components/RevenueChart';

<RevenueChart data={revenueByMonth} />
```

### ProtectedRoute

Authentication guard wrapper.

**Props:**
- `children`: Protected content

**Usage:**
```tsx
import { ProtectedRoute } from '@/components/ProtectedRoute';

<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

## 🎯 Common Patterns

### Form with Validation

```tsx
const [formData, setFormData] = useState({
  name: '',
  email: '',
  status: 'active'
});
const [errors, setErrors] = useState({});

const handleSubmit = async (e) => {
  e.preventDefault();

  // Validate
  const newErrors = {};
  if (!formData.name) newErrors.name = 'Name is required';
  if (!formData.email) newErrors.email = 'Email is required';

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  // Submit
  try {
    await apiCall(formData);
    toast.success('Success!');
  } catch (error) {
    toast.error('Error!');
  }
};

return (
  <form onSubmit={handleSubmit}>
    <Input
      label="Name"
      value={formData.name}
      onChange={(e) => setFormData({...formData, name: e.target.value})}
      error={errors.name}
      required
    />
    <Button type="submit">Submit</Button>
  </form>
);
```

### List with Search & Pagination

```tsx
const [items, setItems] = useState([]);
const [search, setSearch] = useState('');
const [page, setPage] = useState(1);
const [loading, setLoading] = useState(false);

const debouncedSearch = useDebounce(search, 300);

useEffect(() => {
  fetchItems();
}, [debouncedSearch, page]);

const fetchItems = async () => {
  setLoading(true);
  try {
    const response = await service.getAll({
      search: debouncedSearch,
      page
    });
    setItems(response.data);
  } catch (error) {
    toast.error('Failed to load items');
  } finally {
    setLoading(false);
  }
};

return (
  <>
    <SearchInput value={search} onChange={(e) => setSearch(e.target.value)} />
    {loading ? (
      <LoadingSpinner />
    ) : (
      <Table columns={columns} data={items} />
    )}
  </>
);
```

### Modal Form

```tsx
const [isModalOpen, setIsModalOpen] = useState(false);
const [formData, setFormData] = useState({ title: '' });

const handleSubmit = async (e) => {
  e.preventDefault();
  await apiCall(formData);
  setIsModalOpen(false);
  setFormData({ title: '' });
};

return (
  <>
    <Button onClick={() => setIsModalOpen(true)}>
      Add Item
    </Button>

    <Modal
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
      title="New Item"
    >
      <form onSubmit={handleSubmit}>
        <Input
          label="Title"
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})}
        />
        <Button type="submit">Create</Button>
      </form>
    </Modal>
  </>
);
```

## 🎨 Styling Guidelines

### Colors

Use Tailwind classes with theme colors:
```tsx
className="bg-primary text-white"
className="text-error"
className="border-success"
```

### Spacing

Consistent spacing scale:
```tsx
className="space-y-6"  // Vertical spacing
className="gap-4"      // Grid/flex gap
className="p-6"        // Padding
className="mb-4"       // Margin
```

### Typography

```tsx
className="text-3xl font-bold"     // Page title
className="text-xl font-semibold"  // Section title
className="text-sm text-gray-600"  // Helper text
```

### Responsive

Mobile-first approach:
```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
className="hidden md:block"
className="flex flex-col md:flex-row"
```

## 🔧 Utility Hooks

### useDebounce

```tsx
import { useDebounce } from '@/hooks/useDebounce';

const [search, setSearch] = useState('');
const debouncedSearch = useDebounce(search, 300);

useEffect(() => {
  // API call with debouncedSearch
}, [debouncedSearch]);
```

## 📦 Import Patterns

### Named Imports
```tsx
import { Button, Card, Table } from '@/components/ui';
```

### Individual Imports
```tsx
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
```

### Services
```tsx
import { trainersService } from '@/services/trainers';
```

### Utils
```tsx
import { formatCurrency, formatDate } from '@/utils/format';
```

---

**Component Library Version**: 1.0
**Total Components**: 27
**Design System**: Smartan Brand Colors + Tailwind CSS
