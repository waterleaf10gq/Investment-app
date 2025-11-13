
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { PortfolioChart } from './components/PortfolioChart';
import { AssetCard } from './components/AssetCard';
import { TransactionRow } from './components/TransactionRow';
import { MOCK_ASSETS, MOCK_TRANSACTIONS, MOCK_CHART_DATA, MOCK_USER, MOCK_NOTIFICATIONS, MOCK_ALL_MARKET_LISTINGS } from './constants';
import type { Transaction, ChartDataPoint, Notification, PortfolioAsset, CryptoAsset, MarketListing, ToastData, StockAsset } from './types';
import { AssetClass, TransactionType, TransactionStatus } from './types';
import { BellIcon, SearchIcon, TrendingUpIcon, WalletIcon, MinusIcon, LogoutIcon, ArrowUpIcon } from './components/icons/Icons';
import { MarketsPage } from './components/MarketsPage';
import { WatchlistPage } from './components/WatchlistPage';
import { AssetsPage } from './components/AssetsPage';
import { AccountPage } from './components/AccountPage';
import { SettingsPage } from './components/SettingsPage';
import { ActionModal } from './components/ActionModal';
import { RealDepositModal } from './components/RealDepositModal';
import { SearchModal } from './components/SearchModal';
import { NotificationsPanel } from './components/NotificationsPanel';
import { InvestModal } from './components/InvestModal';
import { AddAssetModal } from './components/AddAssetModal';
import { Toast } from './components/Toast';
import { AssetDetailsModal } from './components/AssetDetailsModal';
import { AdminDashboard } from './components/admin/AdminDashboard';

type UserRole = 'user' | 'admin';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [assets, setAssets] = useState<PortfolioAsset[]>(MOCK_ASSETS);
  const [marketData, setMarketData] = useState<MarketListing[]>(MOCK_ALL_MARKET_LISTINGS);
  const [updatedSymbols, setUpdatedSymbols] = useState<{ [symbol: string]: 'up' | 'down' }>({});
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [timePeriod, setTimePeriod] = useState('1W');
  const [activePage, setActivePage] = useState('Home');
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [transactionFilter, setTransactionFilter] = useState<'ALL' | 'BUY_SELL' | 'DEPOSIT' | 'WITHDRAWAL'>('ALL');
  
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [isAddAssetModalOpen, setIsAddAssetModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState<'Buy' | 'Sell' | 'Withdraw' | 'Deposit'>('Buy');
  const [selectedAssetForModal, setSelectedAssetForModal] = useState<string | undefined>(undefined);
  const [darkMode, setDarkMode] = useState(false);
  
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isNotificationsPanelOpen, setIsNotificationsPanelOpen] = useState(false);

  const [isInvestModalOpen, setIsInvestModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedMarketListing, setSelectedMarketListing] = useState<MarketListing | null>(null);
  const [selectedPortfolioAsset, setSelectedPortfolioAsset] = useState<PortfolioAsset | null>(null);
  
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [user, setUser] = useState(MOCK_USER);

  const [userRole, setUserRole] = useState<UserRole>('user');

  // Simulate real-time data updates with price flash
  useEffect(() => {
    const interval = setInterval(() => {
      const updates: { [symbol: string]: 'up' | 'down' } = {};
      setMarketData(prevData =>
        prevData.map(listing => {
          const change = (Math.random() - 0.5) * 0.5; // Small random change
          
          const getPrice = (l: MarketListing) => {
             if ('price' in l) return l.price;
             if ('pricePerShare' in l) return l.pricePerShare;
             if ('spotPrice' in l) return l.spotPrice;
             if ('nav' in l) return l.nav;
             return null;
          }

          const currentPrice = getPrice(listing);
          if (currentPrice === null) return listing;

          const newPrice = currentPrice * (1 + change / 100);
          
          if (Math.abs(change) > 0.1) { // Only mark as updated if change is significant
            updates[listing.symbol] = change > 0 ? 'up' : 'down';
          }

          const updatedListing = { ...listing };
          if ('price' in updatedListing) updatedListing.price = newPrice;
          if ('pricePerShare' in updatedListing) updatedListing.pricePerShare = newPrice;
          if ('spotPrice' in updatedListing) updatedListing.spotPrice = newPrice;
          if ('nav' in updatedListing) updatedListing.nav = newPrice;
          if ('change24h' in updatedListing) updatedListing.change24h += change;

          return updatedListing;
        })
      );
      setUpdatedSymbols(updates);
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  // Update portfolio asset values based on market data
  useEffect(() => {
    setAssets(prevAssets =>
      prevAssets.map(asset => {
        const marketItem = marketData.find(m => 'symbol' in asset && m.symbol === asset.symbol);
        if (!marketItem) return asset;

        if (asset.class === AssetClass.CRYPTO && 'price' in marketItem) {
          return { ...asset, value: marketItem.price, change24h: marketItem.change24h };
        }
        if (asset.class === AssetClass.STOCKS && 'price' in marketItem) {
          return { ...asset, currentPrice: marketItem.price, change24h: marketItem.change24h };
        }
        if (asset.class === AssetClass.COMMODITIES && 'spotPrice' in marketItem) {
          return { ...asset, currentPrice: marketItem.spotPrice, change24h: marketItem.change24h };
        }
        return asset;
      })
    );
  }, [marketData]);


  const addToast = (message: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const { totalPortfolioValue, totalChange24h, totalChangePercent } = React.useMemo(() => {
    let totalValue = 0;
    let totalChange = 0;
    
    assets.forEach(asset => {
      switch (asset.class) {
        case AssetClass.CRYPTO:
          totalValue += asset.holdings * asset.value;
          totalChange += asset.holdings * asset.value * (asset.change24h / 100);
          break;
        case AssetClass.STOCKS:
          totalValue += asset.shares * asset.currentPrice;
          totalChange += asset.shares * asset.currentPrice * (asset.change24h / 100);
          break;
        case AssetClass.REAL_ESTATE:
          totalValue += asset.currentMarketValue - asset.mortgageBalance;
          break;
        case AssetClass.RENTALS:
            totalValue += (asset.ownershipPercentage / 100) * asset.propertyValue;
            break;
        case AssetClass.RETIREMENT:
          totalValue += asset.balance;
          break;
        case AssetClass.GROWTH:
          const years = (new Date().getTime() - new Date(asset.startDate).getTime()) / (1000 * 60 * 60 * 24 * 365.25);
          totalValue += asset.initialValue * Math.pow(1 + asset.annualGrowthRate / 100, years);
          break;
        case AssetClass.BUSINESS:
          totalValue += (asset.equityPercentage / 100) * asset.companyValuation;
          break;
        case AssetClass.COMMODITIES:
            totalValue += asset.quantity * asset.currentPrice;
            totalChange += asset.quantity * asset.currentPrice * (asset.change24h / 100);
            break;
        case AssetClass.COLLECTIBLES:
            totalValue += asset.estimatedValue;
            break;
      }
    });

    const changePercent = (totalValue - totalChange) !== 0 ? (totalChange / (totalValue - totalChange)) * 100 : 0;
    return { totalPortfolioValue: totalValue, totalChange24h: totalChange, totalChangePercent: changePercent };
  }, [assets]);
  
  const hasUnreadNotifications = notifications.some(n => !n.read);

  useEffect(() => {
    const isDarkModePreferred = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDarkModePreferred);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setChartData(MOCK_CHART_DATA[timePeriod]);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [timePeriod, activePage]);
  
  const handleTimePeriodChange = (period: string) => {
    setTimePeriod(period);
    setChartData(MOCK_CHART_DATA[period] || []);
  };

  const handleNavigation = (page: string) => {
    if (page === 'Logout') {
      setIsLoggedIn(false);
    } else {
      setActivePage(page);
    }
  };
  
  const tradeableAssets = assets.filter(a => a.class === AssetClass.CRYPTO || a.class === AssetClass.STOCKS) as (CryptoAsset | StockAsset)[];

  const openActionModal = (action: 'Buy' | 'Sell' | 'Withdraw' | 'Deposit', assetSymbol?: string) => {
      setModalAction(action);
      setSelectedAssetForModal(assetSymbol);
      if (action === 'Deposit') {
        setIsDepositModalOpen(true);
      } else {
        setIsActionModalOpen(true);
      }
  };
  
  const closeModal = () => {
      setIsActionModalOpen(false);
      setIsDepositModalOpen(false);
      setIsAddAssetModalOpen(false);
      setIsDetailsModalOpen(false);
      setSelectedAssetForModal(undefined);
  };

  const recordTransaction = (txData: Omit<Transaction, 'id' | 'date' | 'transactionId' | 'status'>) => {
      const newTransaction: Transaction = {
          ...txData,
          id: `txn_${Date.now()}`,
          transactionId: `txn_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
          date: new Date().toISOString(),
          status: TransactionStatus.COMPLETED,
      };
      setTransactions(prev => [newTransaction, ...prev]);
  };

  const handleActionConfirm = (action: 'Buy' | 'Sell' | 'Withdraw' | 'Deposit', amount: number, assetSymbol?: string) => {
      const asset = tradeableAssets.find(a => a.symbol === assetSymbol);
      if (asset) {
        const value = asset.class === AssetClass.CRYPTO ? asset.value : asset.currentPrice;
        recordTransaction({
          type: action as TransactionType,
          asset: { name: asset.name, symbol: asset.symbol, iconUrl: asset.iconUrl },
          amount,
          value: amount * value,
        });
        addToast(`Successfully ${action.toLowerCase() === 'buy' ? 'bought' : action.toLowerCase() === 'sell' ? 'sold' : action.toLowerCase()} ${amount} ${asset.symbol}!`);
      } else if (action === 'Deposit' || action === 'Withdraw') {
         recordTransaction({
          type: action as TransactionType,
          asset: { name: 'USD', symbol: 'USD', iconUrl: '' },
          amount,
          value: amount,
        });
        addToast(`Successfully processed ${action.toLowerCase()} of $${amount.toLocaleString()}.`);
      }
      closeModal();
  };

  const handleSearchSelect = (listing: MarketListing) => {
    setIsSearchModalOpen(false);
    handleOpenInvestModal(listing);
  };
  
  const handleOpenInvestModal = (listing: MarketListing) => {
    setSelectedMarketListing(listing);
    setIsInvestModalOpen(true);
  };

  const handleOpenDetailsModal = (asset: PortfolioAsset) => {
    setSelectedPortfolioAsset(asset);
    setIsDetailsModalOpen(true);
  }
  
  const handleConfirmInvestment = (listing: MarketListing, amount: number) => {
    let price = 0;
    // FIX: Safely access iconUrl on the MarketListing union type, as it's not present on all constituent types.
    const iconUrl = 'iconUrl' in listing ? listing.iconUrl : '';

    switch (listing.class) {
      case AssetClass.CRYPTO:
      case AssetClass.STOCKS:
        price = listing.price;
        break;
      case AssetClass.REAL_ESTATE:
      case AssetClass.RENTALS:
        price = listing.pricePerShare;
        break;
      case AssetClass.RETIREMENT:
      case AssetClass.GROWTH:
        price = listing.nav;
        break;
      case AssetClass.BUSINESS:
        price = amount; // For PE, the investment amount is the value, for 1 "unit".
        break;
      case AssetClass.COMMODITIES:
        price = listing.spotPrice;
        break;
      case AssetClass.COLLECTIBLES:
        price = listing.pricePerCarat > 0 ? listing.pricePerCarat : amount;
        break;
    }

    if (price <= 0) {
      addToast(`Cannot process investment for ${listing.name} with price ${price}.`, 'error');
      setIsInvestModalOpen(false);
      return;
    }
    
    const amountOfAsset = amount / price;
    recordTransaction({
        type: TransactionType.BUY,
        asset: { name: listing.name, symbol: listing.symbol, iconUrl },
        amount: amountOfAsset,
        value: amount,
        notes: `Market buy of ${listing.name}`,
        fees: amount * 0.001 // simulate 0.1% fee
    });
    addToast(`Successfully invested $${amount.toLocaleString()} in ${listing.name}!`);
    setIsInvestModalOpen(false);
  };

  const handleAddAsset = (asset: PortfolioAsset) => {
    setAssets(prev => [asset, ...prev]);
    addToast(`Successfully added ${asset.name} to your portfolio!`);
    setIsAddAssetModalOpen(false);
  };

  const handleUpdateUser = (updatedUser: typeof MOCK_USER) => {
    setUser(updatedUser);
    addToast('Profile updated successfully!');
  };

  const handleToggleNotifications = () => {
    setIsNotificationsPanelOpen(prev => !prev);
    if (!isNotificationsPanelOpen) {
      setTimeout(() => {
         setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      }, 2000); // Mark as read after a short delay
    }
  };
  
  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }

  const filteredTransactions = transactions.filter(tx => {
    if (transactionFilter === 'ALL') return true;
    if (transactionFilter === 'BUY_SELL') return tx.type === 'Buy' || tx.type === 'Sell';
    if (transactionFilter === 'DEPOSIT') return tx.type === 'Deposit';
    if (transactionFilter === 'WITHDRAWAL') return tx.type === 'Withdrawal';
    return false;
  });
  
  if (userRole === 'admin') {
    return (
        <AdminDashboard onExit={() => setUserRole('user')} />
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-neutral-100 dark:bg-neutral-900">
        <div className="text-center p-8 bg-white dark:bg-neutral-800 rounded-2xl shadow-lg">
          <LogoutIcon className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-neutral-800 dark:text-neutral-100 mb-2">You have been logged out.</h1>
          <p className="text-neutral-500 dark:text-neutral-400 mb-6">Thank you for using Perplexity.</p>
          <button 
            onClick={() => setIsLoggedIn(true)} 
            className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Log In Again
          </button>
        </div>
      </div>
    )
  }

  const QuickActionButton: React.FC<{ icon: React.ReactNode; label: string; onClick?: () => void }> = ({ icon, label, onClick }) => (
    <div className="flex flex-col items-center gap-2 text-center flex-1">
      <button onClick={onClick} aria-label={label} className="bg-neutral-100 dark:bg-neutral-700 w-14 h-14 rounded-full flex items-center justify-center text-primary hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors">
        {icon}
      </button>
      <span className="text-sm font-medium text-neutral-600 dark:text-neutral-300">{label}</span>
    </div>
  );

  const Dashboard = () => (
    <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 xl:col-span-9 space-y-6">
          <div className="flex justify-between items-center">
             <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-100">Dashboard</h1>
             <div className="flex items-center gap-4">
                <button onClick={() => setIsSearchModalOpen(true)} className="p-2 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700"><SearchIcon className="w-6 h-6 text-neutral-600 dark:text-neutral-300"/></button>
                <div className="relative">
                  <button onClick={handleToggleNotifications} className="p-2 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 relative">
                    <BellIcon className="w-6 h-6 text-neutral-600 dark:text-neutral-300"/>
                    {hasUnreadNotifications && <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-neutral-800"></span>}
                  </button>
                </div>
                <img src={user.avatarUrl} alt="User" className="w-10 h-10 rounded-full"/>
             </div>
          </div>

          <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm">
            <div className="flex flex-col md:flex-row justify-between md:items-start mb-4">
              <div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Total Net Worth</p>
                {loading ? <div className="h-10 bg-neutral-200 dark:bg-neutral-700 rounded w-48 animate-pulse mt-1"></div> : 
                <p className="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100 font-mono tracking-tighter">
                  ${totalPortfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                }
                {loading ? <div className="h-5 bg-neutral-200 dark:bg-neutral-700 rounded w-32 animate-pulse mt-2"></div> :
                <div className={`flex items-center text-sm font-semibold mt-1 ${totalChange24h >= 0 ? 'text-success' : 'text-danger'}`}>
                  <TrendingUpIcon className={`w-4 h-4 mr-1 ${totalChange24h < 0 ? 'transform rotate-180' : ''}`} />
                  <span>${Math.abs(totalChange24h).toFixed(2)} ({totalChangePercent.toFixed(2)}%) Today</span>
                </div>
                }
              </div>
              <div className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-700/50 p-1 rounded-lg mt-4 md:mt-0">
                {['24H', '1W', '1M', '1Y', 'ALL'].map(period => (
                  <button key={period} onClick={() => handleTimePeriodChange(period)} className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors ${timePeriod === period ? 'bg-white dark:bg-neutral-900 text-primary shadow-sm' : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-600'}`}>
                    {period}
                  </button>
                ))}
              </div>
            </div>
            {loading ? <div className="h-64 bg-neutral-200 dark:bg-neutral-700 rounded-lg animate-pulse"></div> : <PortfolioChart data={chartData} positive={totalChange24h >= 0} />}
          </div>

          <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm">
            <div className="flex justify-around items-start">
                <QuickActionButton icon={<TrendingUpIcon className="w-6 h-6" />} label="Buy" onClick={() => openActionModal('Buy')} />
                <QuickActionButton icon={<MinusIcon className="w-6 h-6" />} label="Sell" onClick={() => openActionModal('Sell')} />
                <QuickActionButton icon={<WalletIcon className="w-6 h-6" />} label="Deposit" onClick={() => openActionModal('Deposit')} />
                <QuickActionButton icon={<ArrowUpIcon className="w-6 h-6" />} label="Withdraw" onClick={() => openActionModal('Withdraw')} />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Your Holdings</h2>
              <button onClick={() => setActivePage('Assets')} className="font-semibold text-primary text-sm hover:underline">View All</button>
            </div>
            <div className="md:grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 space-y-4 md:space-y-0">
              {loading ? Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-24 bg-white dark:bg-neutral-800 rounded-2xl shadow-sm animate-pulse"></div>) : 
                assets.slice(0, 3).map(asset => <AssetCard key={asset.name} asset={asset} />)
              }
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 xl:col-span-3 space-y-6">
           <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm h-full">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">Transaction History</h2>
              <div className="flex items-center gap-2 mb-4 text-sm flex-wrap">
                <button onClick={() => setTransactionFilter('ALL')} className={`px-3 py-1 rounded-full font-semibold transition-colors ${transactionFilter === 'ALL' ? 'bg-primary/10 text-primary' : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'}`}>All</button>
                <button onClick={() => setTransactionFilter('BUY_SELL')} className={`px-3 py-1 rounded-full font-semibold transition-colors ${transactionFilter === 'BUY_SELL' ? 'bg-primary/10 text-primary' : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'}`}>Buy/Sell</button>
                <button onClick={() => setTransactionFilter('DEPOSIT')} className={`px-3 py-1 rounded-full font-semibold transition-colors ${transactionFilter === 'DEPOSIT' ? 'bg-primary/10 text-primary' : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'}`}>Deposits</button>
                <button onClick={() => setTransactionFilter('WITHDRAWAL')} className={`px-3 py-1 rounded-full font-semibold transition-colors ${transactionFilter === 'WITHDRAWAL' ? 'bg-primary/10 text-primary' : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'}`}>Withdrawals</button>
              </div>
              <div className="space-y-1">
                 {loading ? Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-16 bg-neutral-100 dark:bg-neutral-700 rounded-lg animate-pulse"></div>) :
                  (
                    filteredTransactions.length > 0 ? (
                      filteredTransactions.slice(0, 10).map(tx => <TransactionRow key={tx.id} transaction={tx} />)
                    ) : (
                      <p className="text-center text-neutral-500 dark:text-neutral-400 pt-8">No transactions found.</p>
                    )
                  )
                 }
              </div>
           </div>
        </div>
    </div>
  );
  
  const renderPage = () => {
    switch(activePage) {
      case 'Home': return <Dashboard />;
      case 'Markets': return <MarketsPage 
                                marketData={marketData}
                                onTradeClick={handleOpenInvestModal}
                                updatedSymbols={updatedSymbols}
                              />;
      case 'Watchlist': return <WatchlistPage marketData={marketData} onTradeClick={handleOpenInvestModal} updatedSymbols={updatedSymbols} />;
      case 'Assets': return <AssetsPage assets={assets} onAddAssetClick={() => setIsAddAssetModalOpen(true)} onDetailsClick={handleOpenDetailsModal} />;
      case 'Account': return <AccountPage user={user} onUpdateUser={handleUpdateUser} addToast={addToast} />;
      case 'Settings': return <SettingsPage darkMode={darkMode} setDarkMode={setDarkMode} />;
      default: return <Dashboard />;
    }
  }

  return (
    <div className="flex h-screen font-sans">
      <Toast toasts={toasts} />
      <Sidebar 
        activePage={activePage} 
        setActivePage={handleNavigation}
        onSwitchToAdmin={() => setUserRole('admin')}
      />
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <main className="flex-1 overflow-y-auto bg-neutral-50 dark:bg-neutral-900 pb-20 md:pb-0">
          <div className="container mx-auto p-4 md:p-6 lg:p-8">
            {renderPage()}
          </div>
        </main>
        {isNotificationsPanelOpen && <NotificationsPanel 
            isOpen={isNotificationsPanelOpen} 
            notifications={notifications} 
            onClose={() => setIsNotificationsPanelOpen(false)} 
            onMarkAllAsRead={markAllNotificationsAsRead}
        />}
      </div>
      <BottomNav activePage={activePage} setActivePage={handleNavigation} />
      <ActionModal
          isOpen={isActionModalOpen}
          onClose={closeModal}
          action={modalAction}
          assets={tradeableAssets}
          onConfirm={handleActionConfirm}
          selectedAssetSymbol={selectedAssetForModal}
      />
      <RealDepositModal
          isOpen={isDepositModalOpen}
          onClose={closeModal}
          assets={assets.filter(a => a.class === AssetClass.CRYPTO) as CryptoAsset[]}
      />
      <AddAssetModal 
        isOpen={isAddAssetModalOpen}
        onClose={closeModal}
        onAddAsset={handleAddAsset}
      />
      <SearchModal 
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        marketData={marketData}
        onSelectAsset={handleSearchSelect}
      />
      {selectedMarketListing && (
        <InvestModal 
            isOpen={isInvestModalOpen}
            onClose={() => setIsInvestModalOpen(false)}
            listing={selectedMarketListing}
            onConfirm={handleConfirmInvestment}
        />
      )}
      {selectedPortfolioAsset && (
        <AssetDetailsModal
          isOpen={isDetailsModalOpen}
          onClose={closeModal}
          asset={selectedPortfolioAsset}
        />
      )}
    </div>
  );
};

export default App;