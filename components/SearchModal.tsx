
import React, { useState } from 'react';
import type { MarketListing } from '../types';
import { AssetClass } from '../types';
import { SearchIcon, XIcon } from './icons/Icons';
import { AssetIcon } from './AssetIcon';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  marketData: MarketListing[];
  onSelectAsset: (asset: MarketListing) => void;
}

const formatCurrency = (value: number) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toLocaleString('en-US')}`;
};

const getPriceDisplay = (asset: MarketListing) => {
    if (asset.class === AssetClass.CRYPTO || asset.class === AssetClass.STOCKS) {
      return `$${asset.price.toLocaleString()}`;
    }
    if (asset.class === AssetClass.REAL_ESTATE || asset.class === AssetClass.RENTALS) {
      return `$${asset.pricePerShare.toLocaleString()}`;
    }
    if (asset.class === AssetClass.RETIREMENT || asset.class === AssetClass.GROWTH) {
      return `$${asset.nav.toLocaleString()}`;
    }
    if (asset.class === AssetClass.BUSINESS) {
      return `Min. ${formatCurrency(asset.minInvestment)}`;
    }
    if (asset.class === AssetClass.COMMODITIES) {
        return `$${asset.spotPrice.toLocaleString()}`;
    }
    return '-';
};

const SearchResult: React.FC<{ asset: MarketListing; onSelect: () => void }> = ({ asset, onSelect }) => (
    <button onClick={onSelect} className="w-full text-left p-4 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg flex justify-between items-center transition-colors">
        <div className="flex items-center gap-4">
            <AssetIcon iconUrl={asset.iconUrl || ''} symbol={asset.symbol} className="w-8 h-8"/>
            <div>
                <p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 font-mono">{asset.symbol}</p>
            </div>
        </div>
        <p className="font-mono font-semibold text-neutral-900 dark:text-neutral-50">{getPriceDisplay(asset)}</p>
    </button>
);

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, marketData, onSelectAsset }) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredData = marketData.filter(asset =>
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-neutral-50 dark:bg-neutral-900 z-50 p-4 sm:p-6 md:p-8" role="dialog" aria-modal="true">
      <div className="max-w-xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-100">Search Assets</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700">
            <XIcon className="w-6 h-6 text-neutral-600 dark:text-neutral-300" />
          </button>
        </div>

        <div className="relative mb-4">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search by name or symbol..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-600 rounded-lg text-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
          />
        </div>

        <div className="space-y-2 max-h-[70vh] overflow-y-auto">
          {filteredData.length > 0 ? (
            filteredData.map(asset => (
              <SearchResult 
                key={asset.symbol} 
                asset={asset} 
                onSelect={() => onSelectAsset(asset)}
              />
            ))
          ) : (
            <p className="text-center text-neutral-500 dark:text-neutral-400 py-8">
              No assets found for "{searchTerm}".
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
