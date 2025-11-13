
import React, { useState } from 'react';
import type { Transaction } from '../types';
import { TransactionStatus, TransactionType } from '../types';
import { ArrowDownIcon, ArrowUpIcon, PlusIcon, MinusIcon, ChevronDownIcon } from './icons/Icons';
import { AssetIcon } from './AssetIcon';

interface TransactionRowProps {
  transaction: Transaction;
}

const getTransactionIcon = (transaction: Transaction) => {
  const baseClasses = "w-10 h-10 rounded-full flex items-center justify-center";
  switch (transaction.type) {
    case TransactionType.BUY:
    case TransactionType.SELL:
      return (
        <div className="relative">
          <AssetIcon iconUrl={transaction.asset.iconUrl} symbol={transaction.asset.symbol} className="w-10 h-10" />
          <div className={`absolute -bottom-1 -right-1 rounded-full flex items-center justify-center w-5 h-5 ${transaction.type === TransactionType.BUY ? 'bg-success' : 'bg-danger'} text-white`}>
            {transaction.type === TransactionType.BUY ? <PlusIcon className="w-3 h-3" strokeWidth={3} /> : <MinusIcon className="w-3 h-3" strokeWidth={3} />}
          </div>
        </div>
      );
    case TransactionType.DEPOSIT:
      return <div className={`${baseClasses} bg-green-100 text-green-600`}><ArrowDownIcon className="w-5 h-5"/></div>;
    case TransactionType.WITHDRAWAL:
      return <div className={`${baseClasses} bg-red-100 text-red-600`}><ArrowUpIcon className="w-5 h-5"/></div>;
    default:
      return <div className={`${baseClasses} bg-neutral-100`}></div>;
  }
};

const getStatusBadge = (status: TransactionStatus) => {
    switch (status) {
        case TransactionStatus.COMPLETED:
            return <span className="text-xs font-medium text-success">Completed</span>
        case TransactionStatus.PENDING:
            return <span className="text-xs font-medium text-yellow-500">Pending</span>
        case TransactionStatus.FAILED:
            return <span className="text-xs font-medium text-danger">Failed</span>
    }
}

const DetailRow: React.FC<{ label: string, value: string | number }> = ({ label, value }) => (
    <div className="flex justify-between text-xs">
        <span className="text-neutral-500 dark:text-neutral-400">{label}</span>
        <span className="font-mono text-neutral-700 dark:text-neutral-300">{value}</span>
    </div>
);

export const TransactionRow: React.FC<TransactionRowProps> = ({ transaction }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isCredit = transaction.type === TransactionType.BUY || transaction.type === TransactionType.DEPOSIT;

  return (
    <>
      <div 
        className="flex items-center gap-4 p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700/50 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {getTransactionIcon(transaction)}
        <div className="flex-1">
          <p className="font-semibold text-neutral-800 dark:text-neutral-100">{transaction.type} {transaction.asset.symbol}</p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">{new Date(transaction.date).toLocaleDateString()}</p>
        </div>
        <div className="text-right">
          <p className={`font-semibold font-mono ${isCredit ? 'text-success' : 'text-neutral-800 dark:text-neutral-100'}`}>
            {isCredit ? '+' : '-'}${transaction.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          {getStatusBadge(transaction.status)}
        </div>
        <ChevronDownIcon className={`w-5 h-5 text-neutral-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
      </div>
      {isExpanded && (
        <div className="bg-neutral-50 dark:bg-neutral-700/50 p-3 mx-2 mb-2 rounded-lg space-y-2 animate-fade-in">
          {transaction.transactionId && <DetailRow label="Transaction ID" value={transaction.transactionId} />}
          {transaction.fees !== undefined && <DetailRow label="Fees" value={`$${transaction.fees.toFixed(2)}`} />}
          {transaction.notes && (
             <div className="text-xs">
                <span className="text-neutral-500 dark:text-neutral-400">Notes</span>
                <p className="text-neutral-700 dark:text-neutral-300">{transaction.notes}</p>
            </div>
          )}
          {!transaction.transactionId && !transaction.fees && !transaction.notes && (
            <p className="text-xs text-neutral-500 dark:text-neutral-400 text-center">No additional details available.</p>
          )}
        </div>
      )}
    </>
  );
};
