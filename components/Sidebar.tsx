
import React from 'react';
import { HomeIcon, ChartBarIcon, StarIcon, CollectionIcon, UserCircleIcon, CogIcon, LogoutIcon, PlusCircleIcon, ShieldExclamationIcon } from './icons/Icons';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick, className }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors text-left ${
      active
        ? 'bg-primary text-white'
        : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 hover:text-neutral-800 dark:hover:text-neutral-100'
    } ${className}`}
  >
    {icon}
    <span className="ml-4 font-semibold">{label}</span>
  </button>
);

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onSwitchToAdmin: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, onSwitchToAdmin }) => {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-neutral-800 border-r border-neutral-200 dark:border-neutral-700 p-4">
      <div className="flex items-center gap-2 px-4 py-2 mb-8">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 2L13.545 5.13L16.91 5.64L14.455 7.97L15.09 11.26L12 9.77L8.91 11.26L9.545 7.97L7.09 5.64L10.455 5.13L12 2Z" fill="currentColor" opacity="0.5"/>
        </svg>
        <span className="text-xl font-bold text-neutral-800 dark:text-neutral-100">Perplexity</span>
      </div>
      <nav className="flex-1 space-y-2">
        <NavItem icon={<HomeIcon className="w-6 h-6" />} label="Home" active={activePage === 'Home'} onClick={() => setActivePage('Home')} />
        <NavItem icon={<ChartBarIcon className="w-6 h-6" />} label="Markets" active={activePage === 'Markets'} onClick={() => setActivePage('Markets')} />
        <NavItem icon={<StarIcon className="w-6 h-6" />} label="Watchlist" active={activePage === 'Watchlist'} onClick={() => setActivePage('Watchlist')} />
        <NavItem icon={<CollectionIcon className="w-6 h-6" />} label="Assets" active={activePage === 'Assets'} onClick={() => setActivePage('Assets')} />
        <NavItem icon={<UserCircleIcon className="w-6 h-6" />} label="Account" active={activePage === 'Account'} onClick={() => setActivePage('Account')} />
      </nav>
      <div className="space-y-2 pt-2 border-t border-neutral-200 dark:border-neutral-700">
        <NavItem icon={<ShieldExclamationIcon className="w-6 h-6" />} label="Switch to Admin" onClick={onSwitchToAdmin} />
        <NavItem icon={<CogIcon className="w-6 h-6" />} label="Settings" active={activePage === 'Settings'} onClick={() => setActivePage('Settings')} />
        <NavItem icon={<LogoutIcon className="w-6 h-6" />} label="Logout" onClick={() => setActivePage('Logout')} />
      </div>
    </aside>
  );
};