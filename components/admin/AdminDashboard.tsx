
import React, { useState } from 'react';
import { CollectionIcon, HomeIcon, LogoutIcon, ShieldExclamationIcon, UsersIcon, ChartBarIcon } from '../icons/Icons';
import { UserManagementPage } from './UserManagementPage';
import { AssetManagementPage } from './AssetManagementPage';
import { AdminTransactionsPage } from './AdminTransactionsPage';
import { MOCK_PLATFORM_USERS, MOCK_ALL_MARKET_LISTINGS, MOCK_TRANSACTIONS } from '../../constants';

const AdminNavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void; }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors text-left ${active ? 'bg-blue-600 text-white' : 'text-neutral-300 hover:bg-neutral-700 hover:text-white'}`}>
    {icon}
    <span className="ml-4 font-semibold">{label}</span>
  </button>
);

const MetricCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-neutral-800 p-6 rounded-xl flex items-center gap-4">
        <div className="bg-neutral-700 p-3 rounded-full">{icon}</div>
        <div>
            <p className="text-sm text-neutral-400">{title}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </div>
);

const AdminDashboardContent: React.FC = () => (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard title="Total Users" value={MOCK_PLATFORM_USERS.length.toLocaleString()} icon={<UsersIcon className="w-6 h-6 text-blue-400" />} />
            <MetricCard title="Total Value Locked (TVL)" value={`$${MOCK_PLATFORM_USERS.reduce((acc, user) => acc + user.totalValue, 0).toLocaleString()}`} icon={<ChartBarIcon className="w-6 h-6 text-green-400" />} />
            <MetricCard title="Market Listings" value={MOCK_ALL_MARKET_LISTINGS.length.toLocaleString()} icon={<CollectionIcon className="w-6 h-6 text-purple-400" />} />
            <MetricCard title="Total Transactions" value={MOCK_TRANSACTIONS.length.toLocaleString()} icon={<HomeIcon className="w-6 h-6 text-yellow-400" />} />
        </div>
        <p className="text-neutral-400">Welcome to the admin panel. Here you can manage users, assets, and monitor platform activity.</p>
    </div>
);

export const AdminDashboard: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [activePage, setActivePage] = useState('Dashboard');

  const renderPage = () => {
    switch(activePage) {
      case 'Dashboard': return <AdminDashboardContent />;
      case 'Users': return <UserManagementPage />;
      case 'Assets': return <AssetManagementPage />;
      case 'Transactions': return <AdminTransactionsPage />;
      default: return <AdminDashboardContent />;
    }
  }

  return (
    <div className="flex h-screen font-sans bg-neutral-900 text-neutral-200">
      <aside className="hidden md:flex flex-col w-64 bg-neutral-800 border-r border-neutral-700 p-4">
        <div className="flex items-center gap-2 px-4 py-2 mb-8">
          <ShieldExclamationIcon className="w-8 h-8 text-blue-500" />
          <span className="text-xl font-bold text-white">Admin Panel</span>
        </div>
        <nav className="flex-1 space-y-2">
          <AdminNavItem icon={<HomeIcon className="w-6 h-6" />} label="Dashboard" active={activePage === 'Dashboard'} onClick={() => setActivePage('Dashboard')} />
          <AdminNavItem icon={<UsersIcon className="w-6 h-6" />} label="User Management" active={activePage === 'Users'} onClick={() => setActivePage('Users')} />
          <AdminNavItem icon={<CollectionIcon className="w-6 h-6" />} label="Asset Management" active={activePage === 'Assets'} onClick={() => setActivePage('Assets')} />
          <AdminNavItem icon={<ChartBarIcon className="w-6 h-6" />} label="Transactions" active={activePage === 'Transactions'} onClick={() => setActivePage('Transactions')} />
        </nav>
        <div>
          <AdminNavItem icon={<LogoutIcon className="w-6 h-6" />} label="Exit Admin View" onClick={onExit} />
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto p-8">
        {renderPage()}
      </main>
    </div>
  );
};