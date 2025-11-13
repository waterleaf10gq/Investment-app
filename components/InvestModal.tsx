
import React, { useState, useEffect } from 'react';
import type { MarketListing } from '../types';
import { AssetClass } from '../types';
import { XIcon, TrendingUpIcon, CashIcon, KeyIcon, GoldBarIcon, DiamondIcon } from './icons/Icons';
import { AssetIcon } from './AssetIcon';

const formatCurrency = (value: number, compact: boolean = false) => {
    if (compact) {
        if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
        if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
        if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    }
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const Metric: React.FC<{ label: string, value: string | React.ReactNode, icon?: React.ReactNode }> = ({ label, value, icon }) => (
    <div className="flex items-start gap-3">
        {icon && <div className="flex-shrink-0 w-6 h-6 text-neutral-500 dark:text-neutral-400 mt-1">{icon}</div>}
        <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{label}</p>
            <p className="text-lg font-semibold font-mono text-neutral-800 dark:text-neutral-100">{value}</p>
        </div>
    </div>
);

const renderMetrics = (listing: MarketListing) => {
    switch(listing.class) {
        case AssetClass.CRYPTO:
            const isPositive = listing.change24h >= 0;
            return (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <Metric label="Price" value={formatCurrency(listing.price, false)} />
                    <Metric label="24h Change" value={
                        <span className={`flex items-center ${isPositive ? 'text-success' : 'text-danger'}`}>
                            <TrendingUpIcon className={`w-5 h-5 mr-1 ${!isPositive ? 'transform rotate-180' : ''}`} />
                            {listing.change24h.toFixed(2)}%
                        </span>
                    } />
                    <Metric label="Market Cap" value={formatCurrency(listing.marketCap, true)} />
                </div>
            );
        case AssetClass.REAL_ESTATE:
            return (
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <Metric label="Price/Share" value={formatCurrency(listing.pricePerShare, false)} />
                    <Metric label="Dividend Yield" value={`${listing.dividendYield.toFixed(2)}%`} icon={<CashIcon className="w-6 h-6"/>} />
                    <Metric label="YTD Return" value={`${listing.ytdReturn.toFixed(2)}%`} />
                </div>
            );
        case AssetClass.RENTALS:
            return (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <Metric label="Price/Share" value={formatCurrency(listing.pricePerShare, false)} />
                    <Metric label="Rental Yield" value={`${listing.rentalYield.toFixed(2)}%`} icon={<KeyIcon className="w-6 h-6" />} />
                    <Metric label="Property Type" value={listing.propertyType} />
                </div>
            );
        case AssetClass.COMMODITIES:
             const isMetalPositive = listing.change24h >= 0;
            return (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <Metric label="Spot Price" value={formatCurrency(listing.spotPrice, false)} />
                    <Metric label="24h Change" value={
                        <span className={`flex items-center ${isMetalPositive ? 'text-success' : 'text-danger'}`}>
                            <TrendingUpIcon className={`w-5 h-5 mr-1 ${!isMetalPositive ? 'transform rotate-180' : ''}`} />
                            {listing.change24h.toFixed(2)}%
                        </span>
                    } />
                    <Metric label="Asset Type" value={listing.assetType} icon={<GoldBarIcon className="w-6 h-6" />} />
                </div>
            );
        case AssetClass.COLLECTIBLES:
            return (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <Metric label="Price/Carat" value={formatCurrency(listing.pricePerCarat, false)} />
                    <Metric label="YTD Return" value={`${listing.ytdReturn.toFixed(2)}%`} />
                    <Metric label="Asset Type" value={listing.assetType} icon={<DiamondIcon className="w-6 h-6" />} />
                </div>
            );
        case AssetClass.RETIREMENT:
        case AssetClass.GROWTH:
            return (
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <Metric label="NAV" value={formatCurrency(listing.nav, false)} />
                    <Metric label="Expense Ratio" value={`${listing.expenseRatio.toFixed(2)}%`} />
                    <Metric label="YTD Return" value={`${listing.ytdReturn.toFixed(2)}%`} />
                </div>
            );
        case AssetClass.BUSINESS:
            return (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <Metric label="Min. Investment" value={formatCurrency(listing.minInvestment, true)} />
                    <Metric label="Target IRR" value={`${listing.targetIRR.toFixed(1)}%`} />
                    <Metric label="Fund Size" value={formatCurrency(listing.fundSize, true)} />
                </div>
            );
    }
}

interface InvestModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: MarketListing;
  onConfirm: (listing: MarketListing, amount: number) => void;
}

export const InvestModal: React.FC<InvestModalProps> = ({ isOpen, onClose, listing, onConfirm }) => {
    const [amount, setAmount] = useState('');
    const [step, setStep] = useState(1);

    useEffect(() => {
        if (isOpen) {
            setAmount('');
            setStep(1);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleConfirm = () => {
        const numericAmount = parseFloat(amount);
        if (!isNaN(numericAmount) && numericAmount > 0) {
            onConfirm(listing, numericAmount);
        }
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 transition-opacity" aria-modal="true" role="dialog">
            <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl w-full max-w-lg transform transition-all overflow-hidden">
                <div className="relative">
                    <img src={listing.imageUrl} alt={listing.name} className="w-full h-48 object-cover"/>
                    <button onClick={onClose} className="absolute top-3 right-3 p-1.5 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
                
                <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                        <AssetIcon iconUrl={listing.iconUrl || ''} symbol={listing.symbol} className="w-12 h-12 flex-shrink-0" />
                        <div>
                            <h2 className="text-2xl font-bold text-neutral-800 dark:text-neutral-100">{listing.name}</h2>
                            <p className="font-mono text-neutral-500 dark:text-neutral-400">{listing.symbol}</p>
                        </div>
                    </div>

                    <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-6">{listing.description}</p>
                    
                    <div className="bg-neutral-50 dark:bg-neutral-700/50 p-4 rounded-lg mb-6">
                        {renderMetrics(listing)}
                    </div>
                    
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="investment-amount" className="block text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-1">Investment Amount (USD)</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400 font-mono text-lg">$</span>
                                <input
                                    type="number"
                                    id="investment-amount"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="0.00"
                                    className="w-full pl-8 pr-4 py-3 bg-white dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary font-mono text-lg"
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleConfirm}
                            disabled={!amount || parseFloat(amount) <= 0}
                            className="w-full px-4 py-4 bg-primary text-white rounded-lg font-semibold text-lg hover:bg-primary/90 transition-colors disabled:bg-primary/50 disabled:cursor-not-allowed"
                        >
                            Confirm Investment
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
