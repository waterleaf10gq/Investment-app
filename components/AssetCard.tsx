
import React from 'react';
import type { PortfolioAsset } from '../types';
import { AssetClass } from '../types';
import { TrendingUpIcon } from './icons/Icons';
import { AssetIcon } from './AssetIcon';

interface AssetCardProps {
  asset: PortfolioAsset;
}

export const AssetCard: React.FC<AssetCardProps> = ({ asset }) => {
  let totalValue: number;
  let subText: string | React.ReactNode;
  let change24h: number | null = null;

  switch (asset.class) {
    case AssetClass.CRYPTO:
      totalValue = asset.holdings * asset.value;
      subText = <span className="font-mono">{asset.holdings.toLocaleString()} {asset.symbol}</span>;
      change24h = asset.change24h;
      break;
    case AssetClass.REAL_ESTATE:
      totalValue = asset.currentMarketValue - asset.mortgageBalance;
      subText = "Equity";
      break;
    case AssetClass.RETIREMENT:
      totalValue = asset.balance;
      subText = asset.provider;
      break;
    case AssetClass.GROWTH:
        const years = (new Date().getTime() - new Date(asset.startDate).getTime()) / (1000 * 60 * 60 * 24 * 365.25);
        totalValue = asset.initialValue * Math.pow(1 + asset.annualGrowthRate / 100, years);
        subText = `${asset.annualGrowthRate.toFixed(1)}% APY`;
        break;
    case AssetClass.BUSINESS:
        totalValue = (asset.equityPercentage / 100) * asset.companyValuation;
        subText = `${asset.equityPercentage}% Equity`;
        break;
    default:
      totalValue = 0;
      subText = '';
  }

  const isPositive = change24h !== null && change24h >= 0;

  return (
    <div className="bg-white dark:bg-neutral-800 p-4 rounded-2xl shadow-sm flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex items-center gap-4">
        <AssetIcon iconUrl={asset.iconUrl} symbol={asset.class === AssetClass.CRYPTO ? asset.symbol : asset.name.charAt(0)} className="w-10 h-10" />
        <div>
          <p className="font-bold text-neutral-800 dark:text-neutral-100">{asset.name}</p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">{subText}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-semibold font-mono text-neutral-900 dark:text-neutral-50">
          ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
        {change24h !== null && (
          <div className={`flex items-center justify-end text-sm font-semibold ${isPositive ? 'text-success' : 'text-danger'}`}>
            <TrendingUpIcon className={`w-4 h-4 mr-1 ${!isPositive ? 'transform rotate-180' : ''}`} />
            <span>{change24h.toFixed(2)}%</span>
          </div>
        )}
      </div>
    </div>
  );
};