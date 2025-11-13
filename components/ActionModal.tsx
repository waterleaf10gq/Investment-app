
import React, { useState, useEffect } from 'react';
import type { CryptoAsset } from '../types';
import { AssetIcon } from './AssetIcon';
import { XIcon, PlusIcon, MinusIcon, ArrowUpIcon } from './icons/Icons';

type ActionType = 'Buy' | 'Sell' | 'Withdraw';

interface ActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  action: ActionType;
  assets: CryptoAsset[];
  onConfirm: (action: ActionType, amount: number, assetSymbol?: string) => void;
  selectedAssetSymbol?: string;
}

const actionDetails = {
  Withdraw: { title: 'Withdraw Crypto', icon: <ArrowUpIcon className="w-5 h-5" />, cta: 'Withdraw' },
  Buy: { title: 'Buy Crypto', icon: <PlusIcon className="w-5 h-5" />, cta: 'Buy' },
  Sell: { title: 'Sell Crypto', icon: <MinusIcon className="w-5 h-5" />, cta: 'Sell' },
};

export const ActionModal: React.FC<ActionModalProps> = ({ isOpen, onClose, action, assets, onConfirm, selectedAssetSymbol }) => {
  const [amount, setAmount] = useState('');
  const [assetSymbol, setAssetSymbol] = useState(selectedAssetSymbol || (assets.length > 0 ? assets[0].symbol : ''));
  const [step, setStep] = useState(1); // 1 for form, 2 for confirmation

  const selectedAsset = assets.find(a => a.symbol === assetSymbol);

  useEffect(() => {
    // Reset state when modal opens or action changes
    if (isOpen) {
      setAmount('');
      setStep(1);
      setAssetSymbol(selectedAssetSymbol || (assets.length > 0 ? assets[0].symbol : ''));
    }
  }, [isOpen, action, selectedAssetSymbol, assets]);

  if (!isOpen) return null;

  const details = actionDetails[action];
  const needsConfirmation = action === 'Sell' || action === 'Withdraw';

  const handleNextStep = () => {
    if (needsConfirmation) {
      setStep(2);
    } else {
      handleConfirm();
    }
  };

  const handleConfirm = () => {
    onConfirm(action, parseFloat(amount) || 0, assetSymbol);
    onClose();
  };

  const renderForm = () => (
    <>
      {(action === 'Buy' || action === 'Sell' || action === 'Withdraw') && selectedAsset && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-1">Asset</label>
          <select
            value={assetSymbol}
            onChange={(e) => setAssetSymbol(e.target.value)}
            className="w-full p-3 bg-white dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary"
          >
            {assets.map(a => <option key={a.symbol} value={a.symbol}>{a.name} ({a.symbol})</option>)}
          </select>
        </div>
      )}
      <div className="mb-4">
        <label htmlFor="amount" className="block text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-1">Amount</label>
        <div className="relative">
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full p-3 bg-white dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary font-mono text-lg"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 dark:text-neutral-400 font-mono">
            {assetSymbol}
          </span>
        </div>
        { (action === 'Sell' || action === 'Withdraw') && selectedAsset && (
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">Available: {selectedAsset.holdings} {selectedAsset.symbol}</p>
        )}
         { action === 'Buy' && selectedAsset && (
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">Price: ~${selectedAsset.value.toLocaleString()}</p>
        )}
      </div>

      <div className="bg-neutral-50 dark:bg-neutral-700/50 p-4 rounded-lg text-sm space-y-2">
        <div className="flex justify-between">
            <span className="text-neutral-500 dark:text-neutral-400">You will {action === 'Sell' ? 'receive' : 'pay'}:</span>
            <span className="font-mono font-semibold text-neutral-800 dark:text-neutral-100">
                {
                 action === 'Buy' ? `$${((parseFloat(amount || '0')) * (selectedAsset?.value || 0)).toFixed(2)}` :
                 action === 'Sell' ? `$${((parseFloat(amount || '0')) * (selectedAsset?.value || 0)).toFixed(2)}` :
                 `${parseFloat(amount || '0').toFixed(4)} ${assetSymbol}`
                }
            </span>
        </div>
        <div className="flex justify-between">
            <span className="text-neutral-500 dark:text-neutral-400">Transaction Fee:</span>
            <span className="font-mono font-semibold text-neutral-800 dark:text-neutral-100">~ $1.50</span>
        </div>
      </div>
    </>
  );

  const renderConfirmation = () => (
    <div className="text-center">
      <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-2">Please Confirm</h3>
      <p className="text-neutral-600 dark:text-neutral-300 mb-4">
        You are about to {action.toLowerCase()} <span className="font-bold">{amount} {assetSymbol}</span>.
        This action cannot be undone.
      </p>
      <div className="bg-neutral-100 dark:bg-neutral-700 p-4 rounded-lg space-y-2 text-left mb-6">
        <div className="flex justify-between items-center">
            <span className="text-sm text-neutral-500 dark:text-neutral-300">Asset</span>
            <div className="flex items-center gap-2">
                {selectedAsset && <AssetIcon iconUrl={selectedAsset.iconUrl} symbol={selectedAsset.symbol} className="w-5 h-5" />}
                <span className="font-semibold text-neutral-800 dark:text-neutral-100">{selectedAsset?.name}</span>
            </div>
        </div>
        <div className="flex justify-between items-center">
            <span className="text-sm text-neutral-500 dark:text-neutral-300">Amount</span>
            <span className="font-mono font-semibold text-neutral-800 dark:text-neutral-100">{amount} {assetSymbol}</span>
        </div>
        <div className="flex justify-between items-center">
            <span className="text-sm text-neutral-500 dark:text-neutral-300">Value (est.)</span>
            <span className="font-mono font-semibold text-neutral-800 dark:text-neutral-100">${((parseFloat(amount || '0')) * (selectedAsset?.value || 0)).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4 transition-opacity" aria-modal="true" role="dialog">
      <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl w-full max-w-md transform transition-all">
        <div className="flex justify-between items-center p-4 border-b border-neutral-200 dark:border-neutral-700">
          <div className="flex items-center gap-2">
            <div className="text-primary">{details.icon}</div>
            <h2 className="text-lg font-bold text-neutral-800 dark:text-neutral-100">{details.title}</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-500 dark:text-neutral-300">
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {step === 1 ? renderForm() : renderConfirmation()}
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <button
            onClick={step === 1 ? onClose : () => setStep(1)}
            className="flex-1 px-4 py-3 bg-neutral-200 dark:bg-neutral-600 text-neutral-800 dark:text-neutral-100 rounded-lg font-semibold hover:bg-neutral-300 dark:hover:bg-neutral-500 transition-colors"
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </button>
          <button
            onClick={step === 1 ? handleNextStep : handleConfirm}
            disabled={!amount}
            className="flex-1 px-4 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:bg-primary/50 disabled:cursor-not-allowed"
          >
            {step === 1 ? details.cta : `Confirm ${action}`}
          </button>
        </div>
      </div>
    </div>
  );
};