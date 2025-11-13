
import React, { useMemo } from 'react';
import type { MarketListing, MarketCryptoListing, MarketREITListing, MarketFundListing, MarketPEListing, MarketRentalListing, MarketCommodityListing, MarketCollectibleListing, MarketStockListing } from '../types';
import { AssetClass } from '../types';
import { TrendingUpIcon, BuildingOfficeIcon, ChartPieIcon, BriefcaseIcon, CashIcon, KeyIcon, GoldBarIcon, DiamondIcon, PresentationChartLineIcon, FireIcon, PaintBrushIcon } from './icons/Icons';
import { AssetIcon } from './AssetIcon';

const formatCurrency = (value: number, compact: boolean = false) => {
    if (!value) return '$0.00';
    if (compact) {
        if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
        if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
        if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    }
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const getFlashClass = (flashState?: 'up' | 'down') => {
    if (flashState === 'up') return 'animate-flash-green';
    if (flashState === 'down') return 'animate-flash-red';
    return '';
}

// --- Row Components for Each Asset Class ---

const CryptoRow: React.FC<{ asset: MarketCryptoListing, onTrade: (asset: MarketListing) => void, flashState?: 'up' | 'down' }> = ({ asset, onTrade, flashState }) => {
    const isPositive = asset.change24h >= 0;
    const flashClass = getFlashClass(flashState);
    return (
        <tr className="border-b border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
            <td className="p-4"><div className="flex items-center gap-4"><AssetIcon iconUrl={asset.iconUrl} symbol={asset.symbol} className="w-8 h-8" /><div><p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p><p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p></div></div></td>
            <td className={`p-4 text-right font-mono text-neutral-900 dark:text-neutral-100 ${flashClass}`}>{formatCurrency(asset.price)}</td>
            <td className={`p-4 text-right font-semibold ${isPositive ? 'text-success' : 'text-danger'}`}><div className="flex items-center justify-end"><TrendingUpIcon className={`w-4 h-4 mr-1 ${!isPositive ? 'transform rotate-180' : ''}`} /><span>{asset.change24h.toFixed(2)}%</span></div></td>
            <td className="p-4 text-right font-mono text-neutral-700 dark:text-neutral-300 hidden md:table-cell">{formatCurrency(asset.volume24h, true)}</td>
            <td className="p-4 text-right font-mono text-neutral-700 dark:text-neutral-300 hidden md:table-cell">{formatCurrency(asset.marketCap, true)}</td>
            <td className="p-4 text-right"><button onClick={() => onTrade(asset)} aria-label={`Trade ${asset.name}`} className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg font-semibold text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">Trade</button></td>
        </tr>
    );
};

const StockRow: React.FC<{ asset: MarketStockListing, onTrade: (asset: MarketListing) => void, flashState?: 'up' | 'down' }> = ({ asset, onTrade, flashState }) => {
    const isPositive = asset.change24h >= 0;
    const flashClass = getFlashClass(flashState);
    return (
        <tr className="border-b border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
            <td className="p-4"><div className="flex items-center gap-4"><AssetIcon iconUrl={asset.iconUrl} symbol={asset.symbol} className="w-8 h-8" /><div><p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p><p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p></div></div></td>
            <td className={`p-4 text-right font-mono text-neutral-900 dark:text-neutral-100 ${flashClass}`}>{formatCurrency(asset.price)}</td>
            <td className={`p-4 text-right font-semibold ${isPositive ? 'text-success' : 'text-danger'}`}><div className="flex items-center justify-end"><TrendingUpIcon className={`w-4 h-4 mr-1 ${!isPositive ? 'transform rotate-180' : ''}`} /><span>{asset.change24h.toFixed(2)}%</span></div></td>
            <td className="p-4 text-right font-mono text-neutral-700 dark:text-neutral-300 hidden md:table-cell">{formatCurrency(asset.volume24h, true)}</td>
            <td className="p-4 text-right font-mono text-neutral-700 dark:text-neutral-300 hidden md:table-cell">{formatCurrency(asset.marketCap, true)}</td>
            <td className="p-4 text-right"><button onClick={() => onTrade(asset)} aria-label={`Trade ${asset.name}`} className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg font-semibold text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">Trade</button></td>
        </tr>
    );
};

const REITRow: React.FC<{ asset: MarketREITListing, onTrade: (asset: MarketListing) => void, flashState?: 'up' | 'down' }> = ({ asset, onTrade, flashState }) => (
    <tr className="border-b border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
        <td className="p-4"><div className="flex items-center gap-4"><AssetIcon iconUrl="building-office" symbol={asset.symbol} className="w-8 h-8" /><div><p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p><p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p></div></div></td>
        <td className={`p-4 text-right font-mono text-neutral-900 dark:text-neutral-100 ${getFlashClass(flashState)}`}>{formatCurrency(asset.pricePerShare)}</td>
        <td className="p-4 text-right font-semibold text-green-600">{asset.dividendYield.toFixed(2)}% Yield</td>
        <td className="p-4 text-right text-neutral-700 dark:text-neutral-300 hidden md:table-cell">{asset.ytdReturn.toFixed(2)}% YTD</td>
        <td className="p-4 text-right"><button onClick={() => onTrade(asset)} className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg font-semibold text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">Invest</button></td>
    </tr>
);

const RentalRow: React.FC<{ asset: MarketRentalListing, onTrade: (asset: MarketListing) => void }> = ({ asset, onTrade }) => (
    <tr className="border-b border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
        <td className="p-4"><div className="flex items-center gap-4"><AssetIcon iconUrl="key" symbol={asset.symbol} className="w-8 h-8" /><div><p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p><p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p></div></div></td>
        <td className="p-4 text-right font-mono text-neutral-900 dark:text-neutral-100">{formatCurrency(asset.pricePerShare)}</td>
        <td className="p-4 text-right font-semibold text-green-600">{asset.rentalYield.toFixed(2)}% Yield</td>
        <td className="p-4 text-right text-neutral-700 dark:text-neutral-300 hidden md:table-cell">{asset.propertyType}</td>
        <td className="p-4 text-right"><button onClick={() => onTrade(asset)} className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg font-semibold text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">Invest</button></td>
    </tr>
);

const FundRow: React.FC<{ asset: MarketFundListing, onTrade: (asset: MarketListing) => void, flashState?: 'up' | 'down' }> = ({ asset, onTrade, flashState }) => (
    <tr className="border-b border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
        <td className="p-4"><div className="flex items-center gap-4"><AssetIcon iconUrl={asset.class === AssetClass.RETIREMENT ? 'piggy-bank' : 'chart-pie'} symbol={asset.symbol} className="w-8 h-8" /><div><p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p><p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p></div></div></td>
        <td className={`p-4 text-right font-mono text-neutral-900 dark:text-neutral-100 ${getFlashClass(flashState)}`}>{formatCurrency(asset.nav)}</td>
        <td className="p-4 text-right text-neutral-700 dark:text-neutral-300">{asset.expenseRatio.toFixed(2)}% ER</td>
        <td className="p-4 text-right text-neutral-700 dark:text-neutral-300 hidden md:table-cell">{asset.ytdReturn.toFixed(2)}% YTD</td>
        <td className="p-4 text-right"><button onClick={() => onTrade(asset)} className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg font-semibold text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">Invest</button></td>
    </tr>
);

const PERow: React.FC<{ asset: MarketPEListing, onTrade: (asset: MarketListing) => void }> = ({ asset, onTrade }) => (
    <tr className="border-b border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
        <td className="p-4"><div className="flex items-center gap-4"><AssetIcon iconUrl="briefcase" symbol={asset.symbol} className="w-8 h-8" /><div><p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p><p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p></div></div></td>
        <td className="p-4 text-right font-mono text-neutral-900 dark:text-neutral-100">{formatCurrency(asset.minInvestment, true)}</td>
        <td className="p-4 text-right font-semibold text-green-600">{asset.targetIRR.toFixed(1)}% IRR</td>
        <td className="p-4 text-right text-neutral-700 dark:text-neutral-300 hidden md:table-cell">{formatCurrency(asset.fundSize, true)}</td>
        <td className="p-4 text-right"><button onClick={() => onTrade(asset)} className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg font-semibold text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">Invest</button></td>
    </tr>
);

const CommodityRow: React.FC<{ asset: MarketCommodityListing, onTrade: (asset: MarketListing) => void, flashState?: 'up' | 'down' }> = ({ asset, onTrade, flashState }) => {
    const isPositive = asset.change24h >= 0;
    return (
        <tr className="border-b border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
            <td className="p-4"><div className="flex items-center gap-4"><AssetIcon iconUrl={asset.name.toLowerCase().includes('gold') ? 'gold-bar' : 'fire'} symbol={asset.symbol} className="w-8 h-8" /><div><p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p><p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p></div></div></td>
            <td className={`p-4 text-right font-mono text-neutral-900 dark:text-neutral-100 ${getFlashClass(flashState)}`}>{formatCurrency(asset.spotPrice)}</td>
            <td className={`p-4 text-right font-semibold ${isPositive ? 'text-success' : 'text-danger'}`}><div className="flex items-center justify-end"><TrendingUpIcon className={`w-4 h-4 mr-1 ${!isPositive ? 'transform rotate-180' : ''}`} /><span>{asset.change24h.toFixed(2)}%</span></div></td>
            <td className="p-4 text-right text-neutral-700 dark:text-neutral-300 hidden md:table-cell">{asset.assetType}</td>
            <td className="p-4 text-right"><button onClick={() => onTrade(asset)} className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg font-semibold text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">Trade</button></td>
        </tr>
    );
};

const CollectibleRow: React.FC<{ asset: MarketCollectibleListing, onTrade: (asset: MarketListing) => void }> = ({ asset, onTrade }) => (
    <tr className="border-b border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
        <td className="p-4"><div className="flex items-center gap-4"><AssetIcon iconUrl="paint-brush" symbol={asset.symbol} className="w-8 h-8" /><div><p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p><p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p></div></div></td>
        <td className="p-4 text-right font-mono text-neutral-900 dark:text-neutral-100">{asset.pricePerCarat > 0 ? `${formatCurrency(asset.pricePerCarat)}/ct` : '-'}</td>
        <td className="p-4 text-right font-semibold text-green-600">{asset.ytdReturn.toFixed(2)}% YTD</td>
        <td className="p-4 text-right text-neutral-700 dark:text-neutral-300 hidden md:table-cell">{asset.assetType}</td>
        <td className="p-4 text-right"><button onClick={() => onTrade(asset)} className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg font-semibold text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">Invest</button></td>
    </tr>
);

const AssetTable: React.FC<{ title: string; icon: React.ReactNode; listings: MarketListing[]; onTrade: (asset: MarketListing) => void; headers: string[], updatedSymbols: { [key: string]: 'up' | 'down' } }> = ({ title, icon, listings, onTrade, headers, updatedSymbols }) => (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center gap-3 p-4 border-b border-neutral-200 dark:border-neutral-700">
            {icon}
            <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-100">{title}</h2>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead className="bg-neutral-50 dark:bg-neutral-900/50">
                    <tr>
                        {headers.map((header) => <th key={header} className="p-4 text-left font-semibold text-neutral-600 dark:text-neutral-400 whitespace-nowrap first:pl-4 last:pr-4 text-right first:text-left">{header}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {listings.map(asset => {
                        const flashState = updatedSymbols[asset.symbol];
                        switch (asset.class) {
                            case AssetClass.CRYPTO: return <CryptoRow key={asset.symbol} asset={asset} onTrade={onTrade} flashState={flashState} />;
                            case AssetClass.STOCKS: return <StockRow key={asset.symbol} asset={asset} onTrade={onTrade} flashState={flashState} />;
                            case AssetClass.REAL_ESTATE: return <REITRow key={asset.symbol} asset={asset} onTrade={onTrade} flashState={flashState} />;
                            case AssetClass.RENTALS: return <RentalRow key={asset.symbol} asset={asset} onTrade={onTrade} />;
                            case AssetClass.COMMODITIES: return <CommodityRow key={asset.symbol} asset={asset} onTrade={onTrade} flashState={flashState} />;
                            case AssetClass.COLLECTIBLES: return <CollectibleRow key={asset.symbol} asset={asset} onTrade={onTrade} />;
                            case AssetClass.RETIREMENT: case AssetClass.GROWTH: return <FundRow key={asset.symbol} asset={asset} onTrade={onTrade} flashState={flashState} />;
                            case AssetClass.BUSINESS: return <PERow key={asset.symbol} asset={asset} onTrade={onTrade} />;
                            default: return null;
                        }
                    })}
                </tbody>
            </table>
        </div>
    </div>
);

interface MarketsPageProps {
  marketData: MarketListing[];
  onTradeClick: (listing: MarketListing) => void;
  updatedSymbols: { [key: string]: 'up' | 'down' };
}

export const MarketsPage: React.FC<MarketsPageProps> = ({ marketData, onTradeClick, updatedSymbols }) => {
    
    const groupedListings = useMemo(() => {
        const groups: Record<string, MarketListing[]> = {};
        const order = [AssetClass.CRYPTO, AssetClass.STOCKS, AssetClass.REAL_ESTATE, AssetClass.RENTALS, AssetClass.COMMODITIES, AssetClass.COLLECTIBLES, AssetClass.RETIREMENT, AssetClass.BUSINESS];
        
        order.forEach(c => groups[c] = []);

        for (const listing of marketData) {
            let groupKey = listing.class;
            if (listing.class === AssetClass.GROWTH) groupKey = AssetClass.RETIREMENT; // Group Growth with Retirement Funds
            if (groups[groupKey]) {
                groups[groupKey].push(listing);
            }
        }
        return groups;
    }, [marketData]);

    const tableConfig: Record<string, { title: string; icon: React.ReactNode; headers: string[] }> = {
        [AssetClass.CRYPTO]: { title: 'Cryptocurrencies', icon: <AssetIcon iconUrl="https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25668/svg/color/btc.svg" symbol="C" className="w-6 h-6" />, headers: ['Asset', 'Price', '24h Change', '24h Volume', 'Market Cap', 'Actions'] },
        [AssetClass.STOCKS]: { title: 'Stocks', icon: <PresentationChartLineIcon className="w-6 h-6 text-neutral-500"/>, headers: ['Company', 'Price', '24h Change', '24h Volume', 'Market Cap', 'Actions'] },
        [AssetClass.REAL_ESTATE]: { title: 'Real Estate (REITs)', icon: <BuildingOfficeIcon className="w-6 h-6 text-neutral-500" />, headers: ['REIT', 'Price/Share', 'Dividend Yield', 'YTD Return', 'Actions'] },
        [AssetClass.RENTALS]: { title: 'Rental Properties', icon: <KeyIcon className="w-6 h-6 text-neutral-500" />, headers: ['Property', 'Price/Share', 'Rental Yield', 'Type', 'Actions'] },
        [AssetClass.COMMODITIES]: { title: 'Commodities', icon: <GoldBarIcon className="w-6 h-6 text-neutral-500" />, headers: ['Commodity', 'Spot Price', '24h Change', 'Type', 'Actions'] },
        [AssetClass.COLLECTIBLES]: { title: 'Collectibles', icon: <PaintBrushIcon className="w-6 h-6 text-neutral-500" />, headers: ['Asset', 'Price/Unit', 'YTD Return', 'Type', 'Actions'] },
        [AssetClass.RETIREMENT]: { title: 'Index & Mutual Funds', icon: <ChartPieIcon className="w-6 h-6 text-neutral-500" />, headers: ['Fund', 'NAV', 'Expense Ratio', 'YTD Return', 'Actions'] },
        [AssetClass.BUSINESS]: { title: 'Private Equity & VC', icon: <BriefcaseIcon className="w-6 h-6 text-neutral-500" />, headers: ['Fund', 'Min. Investment', 'Target IRR', 'Fund Size', 'Actions'] },
    };

    return (
        <div className="space-y-8">
            <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-100">Markets</h1>
            
            {Object.entries(groupedListings).map(([classType, listings]) => {
                const config = tableConfig[classType as AssetClass];
                if (!config || !Array.isArray(listings) || listings.length === 0) return null;
                return (
                    <AssetTable
                        key={classType}
                        title={config.title}
                        icon={config.icon}
                        listings={listings}
                        onTrade={onTradeClick}
                        headers={config.headers}
                        updatedSymbols={updatedSymbols}
                    />
                );
            })}
        </div>
    );
};