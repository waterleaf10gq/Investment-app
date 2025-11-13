import React from 'react';
import { HomeIcon, ChartBarIcon, CollectionIcon, UserCircleIcon } from './icons/Icons';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center flex-1 py-2 rounded-lg transition-colors ${
      active ? 'text-primary' : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
    }`}
  >
    {icon}
    <span className={`text-xs font-medium mt-1 ${active ? 'font-bold' : ''}`}>{label}</span>
  </button>
);

interface BottomNavProps {
    activePage: string;
    setActivePage: (page: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activePage, setActivePage }) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-neutral-800 border-t border-neutral-200 dark:border-neutral-700 flex items-center shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-50">
      <NavItem icon={<HomeIcon className="w-6 h-6" />} label="Home" active={activePage === 'Home'} onClick={() => setActivePage('Home')} />
      <NavItem icon={<ChartBarIcon className="w-6 h-6" />} label="Markets" active={activePage === 'Markets'} onClick={() => setActivePage('Markets')} />
      <NavItem icon={<CollectionIcon className="w-6 h-6" />} label="Assets" active={activePage === 'Assets'} onClick={() => setActivePage('Assets')} />
      <NavItem icon={<UserCircleIcon className="w-6 h-6" />} label="Account" active={activePage === 'Account'} onClick={() => setActivePage('Account')} />
    </nav>
  );
};