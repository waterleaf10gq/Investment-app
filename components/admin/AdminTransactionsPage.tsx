
import React from 'react';
import { MOCK_TRANSACTIONS } from '../../constants';
import { AssetIcon } from '../AssetIcon';
import { TransactionType } from '../../types';

export const AdminTransactionsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">All Platform Transactions</h1>
      <div className="bg-neutral-800 rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-700/50">
              <tr>
                <th className="p-4 font-semibold">Transaction ID</th>
                <th className="p-4 font-semibold">Asset</th>
                <th className="p-4 font-semibold">Type</th>
                <th className="p-4 font-semibold text-right">Value</th>
                <th className="p-4 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-700">
              {MOCK_TRANSACTIONS.map(tx => (
                <tr key={tx.id} className="hover:bg-neutral-700/50">
                  <td className="p-4 font-mono text-neutral-400">{tx.transactionId}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <AssetIcon iconUrl={tx.asset.iconUrl} symbol={tx.asset.symbol} className="w-8 h-8" />
                      <div>
                        <p className="font-bold text-white">{tx.asset.name}</p>
                        <p className="text-neutral-400">{tx