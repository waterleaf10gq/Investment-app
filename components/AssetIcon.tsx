
import React, { useState } from 'react';
import { BuildingOfficeIcon, PiggyBankIcon, ChartPieIcon, BriefcaseIcon, HomeModernIcon, PaintBrushIcon, CubeIcon, KeyIcon, GoldBarIcon, DiamondIcon, PresentationChartLineIcon, FireIcon } from './icons/Icons';

interface AssetIconProps {
  iconUrl: string;
  symbol: string;
  className?: string;
}

const colors = [
  'bg-red-200 text-red-800', 'bg-orange-200 text-orange-800', 'bg-amber-200 text-amber-800',
  'bg-yellow-200 text-yellow-800', 'bg-lime-200 text-lime-800', 'bg-green-200 text-green-800',
  'bg-emerald-200 text-emerald-800', 'bg-teal-200 text-teal-800', 'bg-cyan-200 text-cyan-800',
  'bg-sky-200 text-sky-800', 'bg-blue-200 text-blue-800', 'bg-indigo-200 text-indigo-800',
  'bg-violet-200 text-violet-800', 'bg-purple-200 text-purple-800', 'bg-fuchsia-200 text-fuchsia-800',
  'bg-pink-200 text-pink-800', 'bg-rose-200 text-rose-800',
];

const getSymbolColor = (symbol: string) => {
  if (!symbol) return colors[0];
  const charCodeSum = symbol.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colors[charCodeSum % colors.length];
};

const CustomAssetIcon: React.FC<{ iconKey: string; className?: string; }> = ({ iconKey, className }) => {
    const iconBaseClasses = "w-full h-full p-1.5 text-neutral-600 dark:text-neutral-300";
    let icon;
    switch(iconKey) {
        case 'building-office': icon = <BuildingOfficeIcon className={iconBaseClasses} />; break;
        case 'home-modern': icon = <HomeModernIcon className={iconBaseClasses} />; break;
        case 'key': icon = <KeyIcon className={iconBaseClasses} />; break;
        case 'piggy-bank': icon = <PiggyBankIcon className={iconBaseClasses} />; break;
        case 'chart-pie': icon = <ChartPieIcon className={iconBaseClasses} />; break;
        case 'briefcase': icon = <BriefcaseIcon className={iconBaseClasses} />; break;
        case 'paint-brush': icon = <PaintBrushIcon className={iconBaseClasses} />; break;
        case 'gold-bar': icon = <GoldBarIcon className={iconBaseClasses} />; break;
        case 'diamond': icon = <DiamondIcon className={iconBaseClasses} />; break;
        case 'cube': icon = <CubeIcon className={iconBaseClasses} />; break;
        case 'presentation-chart-line': icon = <PresentationChartLineIcon className={iconBaseClasses} />; break;
        case 'fire': icon = <FireIcon className={iconBaseClasses} />; break;
        default: icon = null;
    }
    return (
        <div className={`${className} rounded-full flex items-center justify-center bg-neutral-200 dark:bg-neutral-700`}>
            {icon}
        </div>
    )
}

export const AssetIcon: React.FC<AssetIconProps> = ({ iconUrl, symbol, className = 'w-10 h-10' }) => {
  const [error, setError] = useState(false);

  const handleImageError = () => {
    setError(true);
  };
  
  const customIconKeys = ['building-office', 'home-modern', 'piggy-bank', 'chart-pie', 'briefcase', 'paint-brush', 'cube', 'key', 'gold-bar', 'diamond', 'presentation-chart-line', 'fire'];
  if (customIconKeys.includes(iconUrl)) {
    return <CustomAssetIcon iconKey={iconUrl} className={className} />;
  }

  const isHttpUrl = iconUrl && iconUrl.startsWith('http');

  if (error || !isHttpUrl) {
    return (
      <div className={`${className} rounded-full flex items-center justify-center font-bold text-sm ${getSymbolColor(symbol)}`} aria-label={`${symbol} icon`}>
        {symbol?.slice(0, 1)}
      </div>
    );
  }

  return (
    <img
      src={iconUrl}
      alt={`${symbol} icon`}
      className={`${className} object-cover rounded-full bg-white dark:bg-neutral-800 p-0.5`}
      onError={handleImageError}
    />
  );
};
