import React from 'react';
import { DatabaseProvider, useDatabase } from './context/DatabaseContext';
import { Auth } from './components/Auth';
import { UserDashboard } from './components/UserDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { SuperAdminDashboard } from './components/SuperAdminDashboard';

const AppContent: React.FC = () => {
  const { currentUser } = useDatabase();

  if (!currentUser) {
    return <Auth />;
  }

  switch (currentUser.role) {
    case 'superadmin':
      return <SuperAdminDashboard />;
    case 'admin':
      return <AdminDashboard />;
    case 'user':
    default:
      return <UserDashboard />;
  }
};

const App: React.FC = () => {
  return (
    <DatabaseProvider>
      <AppContent />
    </DatabaseProvider>
  );
};

export default App;