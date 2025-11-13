
export interface Asset {
  name: string;
  symbol: string;
  iconUrl: string;
  holdings: number;
  value: number;
  change24h: number;
}

export enum TransactionType {
  BUY = 'Buy',
  SELL = 'Sell',
  DEPOSIT = 'Deposit',
  WITHDRAWAL = 'Withdrawal',
}

export enum TransactionStatus {
  COMPLETED = 'Completed',
  PENDING = 'Pending',
  FAILED = 'Failed',
}

export interface Transaction {
  id: string;
  type: TransactionType;
  asset: Pick<Asset, 'name' | 'symbol' | 'iconUrl'>;
  date: string;
  amount: number;
  value: number;
  status: TransactionStatus;
  // Expanded details
  transactionId?: string;
  fees?: number;
  notes?: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

// Updated/New types for private investments
export enum AssetClass {
  CRYPTO = 'Crypto',
  STOCKS = 'Stocks',
  REAL_ESTATE = 'Real Estate',
  RENTALS = 'Rentals',
  RETIREMENT = 'Retirement',
  GROWTH = 'Growth',
  BUSINESS = 'Business',
  COMMODITIES = 'Commodities',
  COLLECTIBLES = 'Collectibles',
}

export interface CryptoAsset {
  class: AssetClass.CRYPTO;
  name: string;
  symbol: string;
  iconUrl: string;
  holdings: number;
  value: number; // Price per unit
  change24h: number;
}

export interface StockAsset {
  class: AssetClass.STOCKS;
  name: string;
  symbol: string;
  iconUrl: string;
  shares: number;
  purchasePrice: number;
  currentPrice: number;
  change24h: number;
}

export interface RealEstateAsset {
  class: AssetClass.REAL_ESTATE;
  name: string;
  iconUrl: string;
  address: string;
  purchasePrice: number;
  purchaseDate: string;
  currentMarketValue: number;
  mortgageBalance: number;
}

export interface RentalAsset {
    class: AssetClass.RENTALS;
    name: string;
    iconUrl: string;
    address: string;
    initialInvestment: number;
    ownershipPercentage: number;
    propertyValue: number;
    monthlyRent: number;
}

export interface Contribution {
    date: string;
    amount: number;
}

export interface RetirementFundAsset {
  class: AssetClass.RETIREMENT;
  name: string;
  iconUrl: string;
  provider: string;
  balance: number;
  contributionHistory: Contribution[];
  performanceMetrics: {
    ytd: number; // as percentage
    sinceInception: number; // as percentage
  };
}

export interface GrowthAsset {
    class: AssetClass.GROWTH;
    name: string;
    iconUrl: string; // This will be a real image URL
    initialValue: number;
    annualGrowthRate: number; // as percentage
    startDate: string;
}

export interface BusinessAsset {
    class: AssetClass.BUSINESS;
    name: string;
    iconUrl: string; // Company logo
    numberOfShares?: number;
    equityPercentage: number;
    companyValuation: number;
    purchaseDate: string;
    initialInvestment: number;
}

export interface CommodityAsset {
  class: AssetClass.COMMODITIES;
  name: string;
  symbol: string;
  iconUrl: string;
  quantity: number;
  unit: string; // e.g., 'oz', 'barrel'
  currentPrice: number; // price per unit
  change24h: number; // percentage
}

export interface CollectibleAsset {
  class: AssetClass.COLLECTIBLES;
  name: string;
  iconUrl: string;
  purchasePrice: number;
  purchaseDate: string;
  estimatedValue: number;
  caratWeight?: number;
  grade?: string;
}


export type PortfolioAsset = CryptoAsset | StockAsset | RealEstateAsset | RetirementFundAsset | GrowthAsset | BusinessAsset | CommodityAsset | CollectibleAsset | RentalAsset;

export interface MarketIndex {
    name: string;
    value: string;
    change24h: number;
    icon: 'building-office' | 'globe-alt';
}

// --- New Market Listing Types ---

export interface MarketCryptoListing {
  class: AssetClass.CRYPTO;
  name: string;
  symbol: string;
  iconUrl: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  description: string;
  imageUrl: string;
}

export interface MarketStockListing {
  class: AssetClass.STOCKS;
  name: string;
  symbol: string;
  iconUrl: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  description: string;
  imageUrl: string;
}

export interface MarketREITListing {
    class: AssetClass.REAL_ESTATE;
    name: string;
    symbol: string;
    pricePerShare: number;
    dividendYield: number; // percentage
    ytdReturn: number; // percentage
    description: string;
    imageUrl: string;
}

export interface MarketRentalListing {
    class: AssetClass.RENTALS;
    name: string;
    symbol: string;
    pricePerShare: number;
    rentalYield: number; // percentage
    propertyType: string;
    description: string;
    imageUrl: string;
}

export interface MarketFundListing {
    class: AssetClass.RETIREMENT | AssetClass.GROWTH;
    name: string;
    symbol: string;
    nav: number; // Net Asset Value per share
    expenseRatio: number; // percentage
    ytdReturn: number; // percentage
    description: string;
    imageUrl: string;
}

export interface MarketPEListing {
    class: AssetClass.BUSINESS;
    name: string;
    symbol: string;
    minInvestment: number;
    targetIRR: number; // percentage
    fundSize: number;
    description: string;
    imageUrl: string;
}

export interface MarketCommodityListing {
    class: AssetClass.COMMODITIES;
    name: string;
    symbol: string;
    spotPrice: number;
    change24h: number;
    assetType: 'ETF' | 'Physical' | 'Futures';
    description: string;
    imageUrl: string;
}

export interface MarketCollectibleListing {
    class: AssetClass.COLLECTIBLES;
    name: string;
    symbol: string;
    pricePerCarat: number;
    ytdReturn: number;
    assetType: 'Fund' | 'Direct';
    description: string;
    imageUrl: string;
}

export type MarketListing = MarketCryptoListing | MarketStockListing | MarketREITListing | MarketFundListing | MarketPEListing | MarketRentalListing | MarketCommodityListing | MarketCollectibleListing;

export interface ToastData {
  id: number;
  message: string;
  type: 'success' | 'error';
}

// For Admin Panel
export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  status: 'Active' | 'Inactive' | 'Suspended';
  lastLogin: string;
  totalValue: number;
}