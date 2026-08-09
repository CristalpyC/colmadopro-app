'use client';

import { AppProvider, useApp } from '../context/AppContext';
import Layout from '../components/Layout';
import LoginScreen from '../components/LoginScreen';
import PosTab from '../components/PosTab';
import InventoryTab from '../components/InventoryTab';
import CustomersTab from '../components/CustomersTab';

function AppContent() {
  const { isAuthenticated, activeTab } = useApp();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <Layout>
      {activeTab === 'pos' && <PosTab />}
      {activeTab === 'inventario' && <InventoryTab />}
      {activeTab === 'clientes' && <CustomersTab />}
    </Layout>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
