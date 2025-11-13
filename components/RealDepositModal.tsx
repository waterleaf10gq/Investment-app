
import React, { useState, useEffect } from 'react';
import type { CryptoAsset } from '../types';
import { XIcon, WalletIcon } from './icons/Icons';
import { AssetIcon } from './AssetIcon';

interface RealDepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  assets: CryptoAsset[];
}

// In a real app, you would use a library like 'qrcode.react'
const QRCodePlaceholder: React.FC<{ value: string }> = ({ value }) => (
    <div className="bg-neutral-100 dark:bg-neutral-700 p-2 rounded-lg flex items-center justify-center">
        <div className="w-40 h-40 bg-white flex items-center justify-center">
            <p className="text-xs text-neutral-500 text-center p-2">QR Code for<br/><span className="font-mono break-all">{value}</span></p>
        </div>
    </div>
);

export const RealDepositModal: React.FC<RealDepositModalProps> = ({ isOpen, onClose, assets }) => {
  const [assetSymbol, setAssetSymbol] = useState(assets.length > 0 ? assets[0].symbol : '');
  const [depositAddress, setDepositAddress] = useState<string | null>(null);
  const [status, setStatus] = useState<'loading' | 'waiting' | 'error'>('loading');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen && assetSymbol) {
      setStatus('loading');
      setDepositAddress(null);
      // --- REAL INTEGRATION POINT ---
      // In a real application, you would make a fetch call to your backend here.
      // fetch('/api/create-deposit', { method: 'POST', body: JSON.stringify({ asset: assetSymbol }) })
      //   .then(res => res.json())
      //   .then(data => {
      //     setDepositAddress(data.address);
      //     setStatus('waiting');
      //   })
      //   .catch(() => setStatus('error'));

      // Simulating a network request to a backend
      const timer = setTimeout(() => {
        // This would be a unique address from your backend
        const newAddress = `mock_addr_${assetSymbol}_${Date.now()}`; 
        setDepositAddress(newAddress);
        setStatus('waiting');
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [isOpen, assetSymbol]);

  if (!isOpen) return null;

  const handleCopy = () => {
    if (depositAddress) {
      navigator.clipboard.writeText(depositAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const selectedAsset = assets.find(a => a.symbol === assetSymbol);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4" aria-modal="true" role="dialog">
      <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl w-full max-w-md transform transition-all">
        <div className="flex justify-between items-center p-4 border-b border-neutral-200 dark:border-neutral-700">
          <div className="flex items-center gap-2">
            <div className="text-primary"><WalletIcon className="w-5 h-5" /></div>
            <h2 className="text-lg font-bold text-neutral-800 dark:text-neutral-100">Deposit Crypto</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-500 dark:text-neutral-300">
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-1">Select asset to deposit</label>
            <select
              value={assetSymbol}
              onChange={(e) => setAssetSymbol(e.target.value)}
              className="w-full p-3 bg-white dark:bg-neutral-700 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-primary"
            >
              {assets.map(a => <option key={a.symbol} value={a.symbol}>{a.name} ({a.symbol})</option>)}
            </select>
          </div>
          
          {status === 'loading' && (
             <div className="text-center p-8 space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="text-neutral-500 dark:text-neutral-400">Generating secure deposit address...</p>
             </div>
          )}

          {status === 'error' && (
              <div className="text-center p-8">
                 <p className="text-danger font-semibold">Failed to generate address.</p>
                 <p className="text-neutral-500 dark:text-neutral-400 text-sm">Please try again later.</p>
              </div>
          )}

          {status === 'waiting' && depositAddress && selectedAsset && (
            <div className="text-center space-y-4">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    Send only <span className="font-bold">{selectedAsset.name} ({selectedAsset.symbol})</span> to this address.
                </p>
                <QRCodePlaceholder value={depositAddress} />
                <div className="relative">
                    <input 
                        type="text" 
                        readOnly 
                        value={depositAddress} 
                        className="w-full bg-neutral-100 dark:bg-neutral-700 p-3 rounded-lg font-mono text-sm text-center border border-neutral-200 dark:border-neutral-600"
                    />
                    <button onClick={handleCopy} className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 bg-primary text-white text-xs font-semibold rounded-md hover:bg-primary/90">
                        {copied ? 'Copied!' : 'Copy'}
                    </button>
                </div>
                 <p className="text-xs text-neutral-500 dark:text-neutral-400 pt-2">
                    Your balance will be credited after the transaction is confirmed on the network (usually 5-10 minutes).
                </p>
            </div>
          )}
        </div>

        <div className="px-6 pb-6">
            <button onClick={onClose} className="w-full px-4 py-3 bg-neutral-200 dark:bg-neutral-600 text-neutral-800 dark:text-neutral-100 rounded-lg font-semibold hover:bg-neutral-300 dark:hover:bg-neutral-500 transition-colors">
                Done
            </button>
        </div>
      </div>
    </div>
  );
};