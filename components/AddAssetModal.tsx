
import React, { useState } from 'react';
import type { PortfolioAsset } from '../types';
import { AssetClass } from '../types';
import { XIcon, PlusCircleIcon } from './icons/Icons';

interface AddAssetModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddAsset: (asset: PortfolioAsset) => void;
}

export const AddAssetModal: React.FC<AddAssetModalProps> = ({ isOpen, onClose, onAddAsset }) => {
    const [assetClass, setAssetClass] = useState<AssetClass>(AssetClass.REAL_ESTATE);
    
    // This would be much more complex with form state for each asset type.
    // For this mock, we'll just add a pre-defined asset.
    const handleAddAsset = () => {
        let newAsset: PortfolioAsset | null = null;
        const id = Date.now().toString();

        switch(assetClass) {
            case AssetClass.REAL_ESTATE:
                newAsset = { class: AssetClass.REAL_ESTATE, name: `New Property ${id.slice(-4)}`, iconUrl: 'home-modern', address: '789 Pine St', purchasePrice: 550000, purchaseDate: new Date().toISOString(), currentMarketValue: 560000, mortgageBalance: 400000 };
                break;
            case AssetClass.BUSINESS:
                newAsset = { class: AssetClass.BUSINESS, name: `New Venture ${id.slice(-4)}`, iconUrl: 'briefcase', equityPercentage: 5, companyValuation: 2000000, purchaseDate: new Date().toISOString(), initialInvestment: 50000 };
                break;
            case AssetClass.COLLECTIBLES:
                newAsset = { class: AssetClass.COLLECTIBLES, name: `New Collectible ${id.slice(-4)}`, iconUrl: 'paint-brush', purchasePrice: 5000, purchaseDate: new Date().toISOString(), estimatedValue: 5200 };
                break;
            // Add cases for other private asset types
        }
        
        if (newAsset) {
            onAddAsset(newAsset);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4" aria-modal="true" role="dialog">
            <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl w-full max-w-md transform transition-all">
                <div className="flex justify-between items-center p-4 border-b border-neutral-200 dark:border-neutral-700">
                    <div className="flex items-center gap-2">
                        <div className="text-primary"><PlusCircleIcon className="w-6 h-6" /></div>
                        <h2 className="text-lg font-bold text-neutral-800 dark:text-neutral-100">Add Private Asset</h2>
                    </div>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-500 dark:text-neutral-300">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-6">
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-1">Asset Type</label>
                        <select
                            value={assetClass}
                            onChange={(e) => setAssetClass(e.target.value as AssetClass)}
                            className="w-full p-3 bg-white dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary"
                        >
                            <option value={AssetClass.REAL_ESTATE}>Real Estate</option>
                            <option value={AssetClass.BUSINESS}>Business</option>
                            <option value={AssetClass.COLLECTIBLES}>Collectible</option>
                            {/* Add other private asset types here */}
                        </select>
                    </div>

                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        This is a simplified demo. Clicking "Add Asset" will add a pre-filled {assetClass} to your portfolio. A real implementation would have a detailed form for each asset type here.
                    </p>
                </div>

                <div className="px-6 pb-6 flex gap-3">
                    <button onClick={onClose} className="flex-1 px-4 py-3 bg-neutral-200 dark:bg-neutral-600 text-neutral-800 dark:text-neutral-100 rounded-lg font-semibold hover:bg-neutral-300 dark:hover:bg-neutral-500 transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleAddAsset} className="flex-1 px-4 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                        Add Asset
                    </button>
                </div>
            </div>
        </div>
    );
};
