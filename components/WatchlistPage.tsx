
import React, { useState, useEffect } from 'react';
import { MOCK_WATCHLIST_SYMBOLS, MOCK_USER } from '../constants';
import type { MarketListing } from '../types';
import { AssetClass } from '../types';
import { TrendingUpIcon, StarIcon } from './icons/Icons';
import { AssetIcon } from './AssetIcon';

const formatCurrency = (value: number) => {
    if (!value) return '$0.00';
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const getFlashClass = (flashState?: 'up' | 'down') => {
    if (flashState === 'up') return 'animate-flash-green';
    if (flashState === 'down') return 'animate-flash-red';
    return '';
}

const WatchlistRow: React.FC<{ asset: MarketListing; onRemove: (symbol: string) => void; onTrade: (listing: MarketListing) => void; flashState?: 'up' | 'down' }> = ({ asset, onRemove, onTrade, flashState }) => {
    
    const getDisplayData = (asset: MarketListing) => {
        switch (asset.class) {
            case AssetClass.CRYPTO:
            case AssetClass.STOCKS:
                return {
                    price: asset.price,
                    change: asset.change24h,
                    marketCap: asset.marketCap,
                    isPositive: asset.change24h >= 0,
                };
            case AssetClass.REAL_ESTATE:
                return {
                    price: asset.pricePerShare,
                    change: asset.ytdReturn,
                    marketCap: null,
                    isPositive: asset.ytdReturn >= 0,
                };
            case AssetClass.RETIREMENT:
            case AssetClass.GROWTH:
                return {
                    price: asset.nav,
                    change: asset.ytdReturn,
                    marketCap: null,
                    isPositive: asset.ytdReturn >= 0,
                };
            default:
                // For Business assets or others that don't fit well.
                return { price: 0, change: 0, marketCap: null, isPositive: false };
        }
    }

    const { price, change, marketCap, isPositive } = getDisplayData(asset);

    return (
        <tr className="border-b border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
            <td className="p-4">
                <div className="flex items-center gap-4">
                    <AssetIcon iconUrl={('iconUrl' in asset && asset.iconUrl) || ''} symbol={asset.symbol} className="w-8 h-8" />
                    <div>
                        <p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p>
                    </div>
                </div>
            </td>
            <td className={`p-4 text-right font-mono text-neutral-900 dark:text-neutral-100 ${getFlashClass(flashState)}`}>${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            <td className={`p-4 text-right font-semibold ${isPositive ? 'text-success' : 'text-danger'}`}>
                <div className="flex items-center justify-end">
                    <TrendingUpIcon className={`w-4 h-4 mr-1 ${!isPositive ? 'transform rotate-180' : ''}`} />
                    <span>{change.toFixed(2)}%</span>
                </div>
            </td>
            <td className="p-4 text-right font-mono text-neutral-700 dark:text-neutral-300 hidden md:table-cell">{marketCap ? formatCurrency(marketCap) : '-'}</td>
            <td className="p-4 text-right">
                <button onClick={() => onTrade(asset)} className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg font-semibold text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">Trade</button>
                <button onClick={() => onRemove(asset.symbol)} aria-label={`Remove ${asset.name} from watchlist`} className="ml-2 text-yellow-500 hover:text-yellow-600 p-2 rounded-full hover:bg-yellow-100 dark:hover:bg-yellow-500/20">
                    <StarIcon className="w-5 h-5 fill-current" />
                </button>
            </td>
        </tr>
    );
};

interface WatchlistPageProps {
  marketData: MarketListing[];
  onTradeClick: (listing: MarketListing) => void;
  updatedSymbols: { [key: string]: 'up' | 'down' };
}

export const WatchlistPage: React.FC<WatchlistPageProps> = ({ marketData, onTradeClick, updatedSymbols }) => {
    const [watchlistSymbols, setWatchlistSymbols] = useState<string[]>(MOCK_WATCHLIST_SYMBOLS);

    const watchlistData = marketData.filter(asset => watchlistSymbols.includes(asset.symbol));
    
    const handleRemove = (symbol: string) => {
        setWatchlistSymbols(prev => prev.filter(s => s !== symbol));
    };

    return (
        <div className="space-y-6">
             <div className="flex justify-between items-center">
                 <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-100">Watchlist</h1>
                 <img src={MOCK_USER.avatarUrl} alt="User" className="w-10 h-10 rounded-full"/>
             </div>
            <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-neutral-50 dark:bg-neutral-900/50 border-b border-neutral-200 dark:border-neutral-700">
                            <tr>
                                <th className="p-4 text-left font-semibold text-neutral-600 dark:text-neutral-400">Asset</th>
                                <th className="p-4 text-right font-semibold text-neutral-600 dark:text-neutral-400">Price</th>
                                <th className="p-4 text-right font-semibold text-neutral-600 dark:text-neutral-400">Change (24h/YTD)</th>
                                <th className="p-4 text-right font-semibold text-neutral-600 dark:text-neutral-400 hidden md:table-cell">Market Cap</th>
                                <th className="p-4 text-right font-semibold text-neutral-600 dark:text-neutral-400 w-48">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {watchlistData.length > 0 ? (
                                watchlistData.map(asset => <WatchlistRow key={asset.symbol} asset={asset} onRemove={handleRemove} onTrade={onTradeClick} flashState={updatedSymbols[asset.symbol]} />)
                            ) : (
                                <tr>
                                    <td colSpan={5} className="text-center p-8 text-neutral-500 dark:text-neutral-400">
                                        Your watchlist is empty. Add assets from the Markets page.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};