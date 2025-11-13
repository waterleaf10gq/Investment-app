
import React from 'react';
import { MOCK_ALL_MARKET_LISTINGS } from '../../constants';
import { AssetClass, MarketListing } from '../../types';
import { AssetIcon } from '../AssetIcon';

const getPrice = (listing: MarketListing) => {
    if ('price' in listing) return listing.price;
    if ('pricePerShare' in listing) return listing.pricePerShare;
    if ('spotPrice' in listing) return listing.spotPrice;
    if ('nav' in listing) return listing.nav;
    if ('minInvestment' in listing) return listing.minInvestment;
    return 0;
}

export const AssetManagementPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Asset Management</h1>
      <div className="bg-neutral-800 rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-700/50">
              <tr>
                <th className="p-4 font-semibold">Asset</th>
                <th className="p-4 font-semibold">Class</th>
                <th className="p-4 font-semibold text-right">Price / Min. Investment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-700">
              {MOCK_ALL_MARKET_LISTINGS.map(asset => (
                <tr key={asset.symbol} className="hover:bg-neutral-700/50">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <AssetIcon iconUrl={'iconUrl' in asset ? asset.iconUrl : ''} symbol={asset.symbol} className="w-10 h-10" />
                      <div>
                        <p className="font-bold text-white">{asset.name}</p>
                        <p className="text-neutral-400">{asset.symbol}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-500/20 text-blue-300">{asset.class}</span>
                  </td>
                  <td className="p-4 font-mono text-right text-white">${getPrice(asset).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};