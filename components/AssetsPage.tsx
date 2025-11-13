
import React, { useState, useMemo } from 'react';
import { AssetIcon } from './AssetIcon';
import { PlusIcon, SearchIcon, ChevronDownIcon, BuildingOfficeIcon, PiggyBankIcon, ChartPieIcon, BriefcaseIcon, CubeIcon, PaintBrushIcon, KeyIcon, GoldBarIcon, DiamondIcon, PresentationChartLineIcon, FireIcon } from './icons/Icons';
import type { PortfolioAsset, CryptoAsset, StockAsset, RealEstateAsset, RetirementFundAsset, GrowthAsset, BusinessAsset, CommodityAsset, CollectibleAsset, RentalAsset } from '../types';
import { AssetClass } from '../types';

const AssetGroupHeader: React.FC<{ icon: React.ReactNode; title: string; count: number }> = ({ icon, title, count }) => (
    <div className="flex items-center gap-3 px-4 py-2 bg-neutral-100 dark:bg-neutral-700/50 border-b border-neutral-200 dark:border-neutral-700">
        {icon}
        <h2 className="text-lg font-bold text-neutral-800 dark:text-neutral-100">{title}</h2>
        <span className="text-sm font-semibold bg-neutral-200 dark:bg-neutral-600 text-neutral-600 dark:text-neutral-300 px-2 py-0.5 rounded-full">{count}</span>
    </div>
);

const formatCurrency = (value: number) => `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Row Components
const CryptoRow: React.FC<{asset: CryptoAsset, onDetails: () => void}> = ({ asset, onDetails }) => (
    <>
        <td className="p-4"><div className="flex items-center gap-3"><AssetIcon iconUrl={asset.iconUrl} symbol={asset.symbol} className="w-8 h-8"/><div><p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p><p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p></div></div></td>
        <td className="p-4 font-mono">{asset.holdings.toLocaleString()}</td>
        <td className="p-4 font-mono font-semibold">{formatCurrency(asset.holdings * asset.value)}</td>
        <td className={`p-4 font-semibold ${asset.change24h >= 0 ? 'text-success' : 'text-danger'}`}>{asset.change24h.toFixed(2)}%</td>
        <td className="p-4 text-center"><button onClick={onDetails} className="text-sm font-semibold text-primary hover:underline">Details</button></td>
    </>
);

const StockRow: React.FC<{asset: StockAsset, onDetails: () => void}> = ({ asset, onDetails }) => (
    <>
        <td className="p-4"><div className="flex items-center gap-3"><AssetIcon iconUrl={asset.iconUrl} symbol={asset.symbol} className="w-8 h-8"/><div><p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p><p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p></div></div></td>
        <td className="p-4 font-mono">{asset.shares.toLocaleString()}</td>
        <td className="p-4 font-mono font-semibold">{formatCurrency(asset.shares * asset.currentPrice)}</td>
        <td className={`p-4 font-semibold ${asset.change24h >= 0 ? 'text-success' : 'text-danger'}`}>{asset.change24h.toFixed(2)}%</td>
        <td className="p-4 text-center"><button onClick={onDetails} className="text-sm font-semibold text-primary hover:underline">Details</button></td>
    </>
);

const PrivateAssetRow: React.FC<{asset: PortfolioAsset, onDetails: () => void}> = ({ asset, onDetails }) => {
    let value = 0;
    let subtext = '';
    if (asset.class === AssetClass.REAL_ESTATE) {
        value = asset.currentMarketValue - asset.mortgageBalance;
        subtext = asset.address;
    } else if (asset.class === AssetClass.RETIREMENT) {
        value = asset.balance;
        subtext = asset.provider;
    } // etc. for other private assets

    return (
        <>
            <td className="p-4"><div className="flex items-center gap-3"><AssetIcon iconUrl={asset.iconUrl} symbol={asset.name.charAt(0)} className="w-8 h-8"/><div><p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p><p className="text-xs text-neutral-500 dark:text-neutral-400">{subtext}</p></div></div></td>
            <td className="p-4 font-mono font-semibold" colSpan={3}>{formatCurrency(value)}</td>
            <td className="p-4 text-center"><button onClick={onDetails} className="text-sm font-semibold text-primary hover:underline">Details</button></td>
        </>
    );
};


export const AssetsPage: React.FC<{ assets: PortfolioAsset[]; onAddAssetClick: () => void; onDetailsClick: (asset: PortfolioAsset) => void }> = ({ assets, onAddAssetClick, onDetailsClick }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [assetClassFilter, setAssetClassFilter] = useState<AssetClass | 'All'>('All');

    const filteredAssets = useMemo(() => { return assets.filter(asset => { const classMatch = assetClassFilter === 'All' || asset.class === assetClassFilter; const searchMatch = searchTerm === '' || asset.name.toLowerCase().includes(searchTerm.toLowerCase()) || ('symbol' in asset && typeof asset.symbol === 'string' && asset.symbol.toLowerCase().includes(searchTerm.toLowerCase())); return classMatch && searchMatch; }); }, [assets, searchTerm, assetClassFilter]);

    const groupedAssets = useMemo(() => { const groups: Record<string, PortfolioAsset[]> = {}; for (const asset of filteredAssets) { if (!groups[asset.class]) { groups[asset.class] = []; } groups[asset.class].push(asset); } return groups; }, [filteredAssets]);

    const renderAssetTable = (classType: string, classAssets: PortfolioAsset[]) => {
        const tableHeaders: Record<string, string[]> = {
            [AssetClass.CRYPTO]: ['Asset', 'Holdings', 'Value', '24h Change', ' '],
            [AssetClass.STOCKS]: ['Company', 'Shares', 'Value', '24h Change', ' '],
            [AssetClass.REAL_ESTATE]: ['Property', '', 'Net Equity', '', ' '],
            [AssetClass.RENTALS]: ['Rental Property', '', 'Net Value', '', ' '],
            [AssetClass.RETIREMENT]: ['Fund', '', 'Balance', '', ' '],
            [AssetClass.GROWTH]: ['Investment', '', 'Current Value', '', ' '],
            [AssetClass.BUSINESS]: ['Company', '', 'Current Value', '', ' '],
            [AssetClass.COMMODITIES]: ['Commodity', '', 'Value', '24h Change', ' '],
            [AssetClass.COLLECTIBLES]: ['Collectible', '', 'Est. Value', '', ' '],
        };

        return (
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-neutral-50 dark:bg-neutral-900/50"><tr>{tableHeaders[classType]?.map((header, i) => (<th key={header} className={`p-4 font-semibold text-neutral-600 dark:text-neutral-400 ${i===0 ? 'text-left' : ''} ${i > 0 && i < 3 ? 'text-left' : 'text-left'}`}>{header}</th>))}</tr></thead>
                    <tbody>
                        {classAssets.map((asset) => (
                            <tr key={`${asset.class}-${asset.name}`} className="border-b border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
                                { (asset.class === AssetClass.CRYPTO) && <CryptoRow asset={asset} onDetails={() => onDetailsClick(asset)} /> }
                                { (asset.class === AssetClass.STOCKS) && <StockRow asset={asset} onDetails={() => onDetailsClick(asset)} /> }
                                { (asset.class !== AssetClass.CRYPTO && asset.class !== AssetClass.STOCKS) && <PrivateAssetRow asset={asset} onDetails={() => onDetailsClick(asset)} /> }
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-100">Your Assets</h1>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="relative flex-1"><SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" /><input type="text" placeholder="Search assets..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary"/></div>
                    <button onClick={onAddAssetClick} className="px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 whitespace-nowrap"><PlusIcon className="w-5 h-5" /><span>Add Asset</span></button>
                </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">{((['All'] as (AssetClass | 'All')[]).concat(Object.values(AssetClass))).map(c => (<button key={c} onClick={() => setAssetClassFilter(c)} className={`px-3 py-1 rounded-full font-semibold text-sm transition-colors ${assetClassFilter === c ? 'bg-primary/10 text-primary' : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'}`}>{c}</button>))}</div>
            
            <div className="space-y-6">
                {Object.keys(groupedAssets).length > 0 ? (
                    Object.keys(groupedAssets).map((classType) => {
                        const classAssets = groupedAssets[classType as AssetClass];
                        const iconMap: Record<string, React.ReactNode> = {
                            [AssetClass.CRYPTO]: <AssetIcon iconUrl="https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25668/svg/color/btc.svg" symbol="C" className="w-6 h-6" />,
                            [AssetClass.STOCKS]: <PresentationChartLineIcon className="w-6 h-6 text-neutral-500" />,
                            [AssetClass.REAL_ESTATE]: <BuildingOfficeIcon className="w-6 h-6 text-neutral-500"/>,
                            [AssetClass.RENTALS]: <KeyIcon className="w-6 h-6 text-neutral-500"/>,
                            [AssetClass.RETIREMENT]: <PiggyBankIcon className="w-6 h-6 text-neutral-500"/>,
                            [AssetClass.GROWTH]: <ChartPieIcon className="w-6 h-6 text-neutral-500"/>,
                            [AssetClass.BUSINESS]: <BriefcaseIcon className="w-6 h-6 text-neutral-500"/>,
                            [AssetClass.COMMODITIES]: <GoldBarIcon className="w-6 h-6 text-neutral-500"/>,
                            [AssetClass.COLLECTIBLES]: <PaintBrushIcon className="w-6 h-6 text-neutral-500"/>,
                        }
                        return (
                            <div key={classType} className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm overflow-hidden">
                                <AssetGroupHeader icon={iconMap[classType]} title={classType} count={classAssets.length} />
                                {renderAssetTable(classType, classAssets)}
                            </div>
                        );
                    })
                ) : (<div className="text-center py-16 bg-white dark:bg-neutral-800 rounded-2xl shadow-sm"><p className="text-neutral-500 dark:text-neutral-400">No assets match your filters.</p></div>)}
            </div>
        </div>
    );
};
