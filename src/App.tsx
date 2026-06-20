import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '@/store/AppContext';
import { AppShell } from '@/components/layout/AppShell';
import { LandingPage } from '@/pages/LandingPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { AssistantPage } from '@/pages/AssistantPage';
import { ProductivityPage } from '@/pages/ProductivityPage';
import { DocumentsPage } from '@/pages/DocumentsPage';
import { UtilitiesPage } from '@/pages/UtilitiesPage';
import { ProfilePage } from '@/pages/ProfilePage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/os" element={<AppShell />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="assistant" element={<AssistantPage />} />
            <Route path="productivity" element={<ProductivityPage />} />
            <Route path="documents" element={<DocumentsPage />} />
            <Route path="utilities" element={<UtilitiesPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
