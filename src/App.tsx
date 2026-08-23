import { Outlet } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';

// Pages
import { LandingPage } from '@/pages/LandingPage';
import { Insights } from '@/pages/Insights';
import { ArticlePage } from '@/pages/ArticlePage';
import { Login } from '@/pages/auth/Login';
import { DashboardLayout } from '@/pages/dashboard/DashboardLayout';
import { Leads } from '@/pages/dashboard/Leads';
import { LeadDetail } from '@/pages/dashboard/LeadDetail';
import type { RouteRecord } from 'vite-react-ssg';

// Placeholder for dashboard overview
function DashboardOverview() {
  return (
    <div>
      <h1 className="text-3xl font-display mb-6 text-[#E8E8E8]">Overview</h1>
      <p className="text-gray-400">Dashboard statistics will go here.</p>
    </div>
  );
}

function RootLayout() {
  return (
    <AuthProvider>
      <Outlet />
      <Analytics />
      <Toaster position="top-left" toastOptions={{ 
        style: { background: '#111', color: '#E8E8E8', border: '1px solid #333' } 
      }} />
    </AuthProvider>
  );
}

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'insights', element: <Insights /> },
      { path: 'insights/:slug', element: <ArticlePage /> },
      { path: 'login', element: <Login /> },
      {
        path: 'dashboard',
        element: <ProtectedRoute />,
        children: [
          {
            element: <DashboardLayout />,
            children: [
              { index: true, element: <DashboardOverview /> },
              { path: 'leads', element: <Leads /> },
              { path: 'leads/:id', element: <LeadDetail /> },
            ]
          }
        ]
      }
    ]
  }
];

export default function App() {
  return <RootLayout />;
}
