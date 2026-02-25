# Quick Start Guide - Smartan Academy Admin Frontend

## 🚀 5-Minute Setup

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Configure Environment
Create `.env` file:
```bash
cp .env.example .env
```

Update with your values:
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your-key-here
VITE_FIREBASE_AUTH_DOMAIN=your-domain.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-bucket.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### Step 3: Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173` - Done! 🎉

## 📋 What You Get

✅ **53 TypeScript/React files** (~5,074 lines of code)

### Pages (11 screens):
- Login
- Dashboard with analytics
- Trainers List/Detail/Form
- Trainees List/Detail/Form
- Invoices List
- Payments List
- Assignments
- Tasks Board
- Reports Center
- Audit Logs
- Settings

### UI Components (12):
- Button (4 variants)
- Card
- Table (sortable)
- Input
- Select
- Badge (5 variants)
- Modal
- Tabs
- Empty State
- Loading Spinner
- Search Input
- Date Picker

### Features:
✅ Firebase Authentication
✅ Protected Routes
✅ API Integration (9 services)
✅ Search & Filters
✅ Pagination
✅ Toast Notifications
✅ Loading States
✅ Error Handling
✅ Responsive Design
✅ Charts (Recharts)
✅ Export (CSV/PDF)
✅ Dark/Light mode ready

## 🎨 UI Preview

```
┌─────────────────────────────────────────────────┐
│  [S] Smartan Academy        🔔  [Profile ▼]    │
├─────────┬───────────────────────────────────────┤
│         │  Dashboard                            │
│ 📊 Dash │  ┌────────┐ ┌────────┐ ┌────────┐   │
│ 👥 Train│  │Revenue │ │Pending │ │Trainees│   │
│ 🎓 Train│  │₹150K   │ │₹25K    │ │   45   │   │
│ 💰 Bill │  └────────┘ └────────┘ └────────┘   │
│   Invoice│                                      │
│   Payments│  Revenue Chart & Recent Activity   │
│ 📝 Assig│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│ ✓ Tasks │                                      │
│ 📊 Report│                                      │
│ 📜 Audit│                                      │
│ ⚙️ Setti│                                      │
└─────────┴───────────────────────────────────────┘
```

## 🔑 Default Login (Development)

Create a user in Firebase Authentication:
- Email: `admin@smartan.com`
- Password: Your choice (minimum 6 characters)

## 📝 Common Commands

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Production build
npm run preview      # Preview build

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format with Prettier
```

## 🎯 First Tasks After Setup

1. **Test Login**: Use Firebase console to create a test user
2. **Check API**: Ensure backend is running on port 5000
3. **Explore UI**: Navigate through all pages
4. **Add Test Data**: Create a trainer and trainee
5. **Check Charts**: View dashboard analytics

## 🐛 Quick Fixes

**Port already in use?**
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

**Can't connect to API?**
- Check backend is running: `http://localhost:5000/api/health`
- Verify `VITE_API_BASE_URL` in `.env`

**Firebase errors?**
- Double-check Firebase config in `.env`
- Enable Email/Password auth in Firebase console

**Build errors?**
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📚 Next Steps

1. Read full [README.md](./README.md) for detailed documentation
2. Review component library in `src/components/ui/`
3. Check API services in `src/services/`
4. Customize theme in `tailwind.config.js`
5. Add your own pages and features

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: {
    DEFAULT: '#YOUR_COLOR',
    hover: '#YOUR_HOVER_COLOR',
  },
}
```

### Add Menu Item
Edit `src/components/layout/Sidebar.tsx`:
```tsx
{
  label: 'Your Page',
  icon: <YourIcon className="w-5 h-5" />,
  path: '/your-page',
}
```

### Add Route
Edit `src/App.tsx`:
```tsx
<Route
  path="/your-page"
  element={
    <ProtectedRoute>
      <AppLayout>
        <YourPage />
      </AppLayout>
    </ProtectedRoute>
  }
/>
```

## ✅ Checklist

- [ ] Dependencies installed
- [ ] Environment variables configured
- [ ] Backend API running
- [ ] Firebase project created
- [ ] Test user created
- [ ] Dev server running
- [ ] Login successful
- [ ] Dashboard loads
- [ ] API calls working

## 🎉 You're Ready!

Start building amazing features for Smartan Academy!

Need help? Check the main README.md or contact the dev team.
