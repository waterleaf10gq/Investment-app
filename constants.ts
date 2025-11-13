

// FIX: Imported `CryptoAsset` to use in the type guard for filtering assets.
import { PortfolioAsset, Transaction, ChartDataPoint, TransactionType, TransactionStatus, Notification, AssetClass, CryptoAsset, StockAsset, MarketIndex, MarketListing, PlatformUser } from './types';

export const MOCK_ASSETS: PortfolioAsset[] = [
  // Crypto Assets
  { class: AssetClass.CRYPTO, name: 'Bitcoin', symbol: 'BTC', iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25668/svg/color/btc.svg', holdings: 0.5, value: 34567.89, change24h: 2.5 },
  { class: AssetClass.CRYPTO, name: 'Ethereum', symbol: 'ETH', iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25668/svg/color/eth.svg', holdings: 10, value: 2345.67, change24h: -1.2 },
  
  // Stock Assets
  { class: AssetClass.STOCKS, name: 'Apple Inc.', symbol: 'AAPL', iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25668/svg/color/apl.svg', shares: 10, purchasePrice: 170.00, currentPrice: 215.50, change24h: 1.8 },
  
  // Real Estate Assets
  { 
    class: AssetClass.REAL_ESTATE, 
    name: 'Primary Residence', 
    iconUrl: 'home-modern', // Using a specific key for a custom icon
    address: '123 Main St, Anytown, USA',
    purchasePrice: 650000,
    purchaseDate: '2020-06-15',
    currentMarketValue: 750000,
    mortgageBalance: 410000,
  },
  {
    class: AssetClass.RENTALS,
    name: 'Beachside Condo',
    iconUrl: 'key',
    address: '456 Ocean View, Beachtown',
    initialInvestment: 120000,
    ownershipPercentage: 100,
    propertyValue: 480000,
    monthlyRent: 3200,
  },
  
  // Retirement Assets
  {
    class: AssetClass.RETIREMENT,
    name: '401(k)',
    iconUrl: 'piggy-bank', // Using a key for a custom icon
    provider: 'Fidelity',
    balance: 185000,
    contributionHistory: [
        { date: '2024-07-01', amount: 1500 },
        { date: '2024-06-01', amount: 1500 },
        { date: '2024-05-01', amount: 1500 },
    ],
    performanceMetrics: {
        ytd: 8.2,
        sinceInception: 12.5,
    }
  },

  // Growth Assets
  {
    class: AssetClass.GROWTH,
    name: 'Fine Art Print',
    iconUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop',
    initialValue: 12000,
    annualGrowthRate: 11.2,
    startDate: '2022-09-01',
  },

  // Business Assets
  {
    class: AssetClass.BUSINESS,
    name: 'Tech Startup Inc.',
    iconUrl: 'briefcase',
    equityPercentage: 1.5,
    companyValuation: 15000000, // $15M
    purchaseDate: '2021-03-10',
    initialInvestment: 100000,
  },
  // New Asset Classes
  {
    class: AssetClass.COMMODITIES,
    name: 'Gold Bullion',
    symbol: 'XAU',
    iconUrl: 'gold-bar',
    quantity: 10,
    unit: 'oz',
    currentPrice: 2350.50,
    change24h: 0.8,
  },
  {
    class: AssetClass.COLLECTIBLES,
    name: 'Classic Car',
    iconUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop',
    purchasePrice: 75000,
    purchaseDate: '2021-01-10',
    estimatedValue: 95000,
  }
];

// FIX: Used a type guard with `filter` to correctly narrow the type of `MOCK_CRYPTO_ASSETS_FOR_TX` to `CryptoAsset[]`.
// This ensures that all assets passed to MOCK_TRANSACTIONS have the required `symbol` property.
const MOCK_TRADEABLE_ASSETS_FOR_TX = MOCK_ASSETS.filter((a): a is CryptoAsset | StockAsset => a.class === AssetClass.CRYPTO || a.class === AssetClass.STOCKS);

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', transactionId: 'txn_1a2b3c4d5e', type: TransactionType.BUY, asset: MOCK_TRADEABLE_ASSETS_FOR_TX[0], date: '2024-07-29T10:30:00Z', amount: 0.1, value: 6913.58, status: TransactionStatus.COMPLETED, fees: 12.50, notes: 'Market buy via exchange.' },
  { id: '2', transactionId: 'txn_6f7g8h9i0j', type: TransactionType.DEPOSIT, asset: { name: 'USD Stablecoin', symbol: 'USDC', iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25668/svg/color/usdc.svg'}, date: '2024-07-28T15:00:00Z', amount: 10000, value: 10000, status: TransactionStatus.COMPLETED, fees: 0, notes: 'ACH deposit from bank.' },
  { id: '3', transactionId: 'txn_k1l2m3n4o5', type: TransactionType.SELL, asset: MOCK_TRADEABLE_ASSETS_FOR_TX[1], date: '2024-07-27T12:45:00Z', amount: 2, value: 4691.34, status: TransactionStatus.COMPLETED, fees: 9.85 },
];

export const MOCK_CHART_DATA: { [key: string]: ChartDataPoint[] } = {
  '24H': [
    { name: '-24h', value: 98000 }, { name: '-18h', value: 98500 }, { name: '-12h', value: 97800 },
    { name: '-6h', value: 99200 }, { name: 'Now', value: 100234.56 },
  ],
  '1W': [
    { name: '7d', value: 95000 }, { name: '6d', value: 96000 }, { name: '5d', value: 95500 },
    { name: '4d', value: 97000 }, { name: '3d', value: 98000 }, { name: '2d', value: 99000 },
    { name: '1d', value: 98500 }, { name: 'Now', value: 100234.56 },
  ],
  '1M': [
    { name: 'W1', value: 92000 }, { name: 'W2', value: 94000 }, { name: 'W3', value: 93000 },
    { name: 'W4', value: 98000 }, { name: 'Now', value: 100234.56 },
  ],
  '1Y': [
    { name: '12m', value: 60000 }, { name: '9m', value: 75000 }, { name: '6m', value: 80000 },
    { name: '3m', value: 95000 }, { name: 'Now', value: 100234.56 },
  ],
  'ALL': [
    { name: 'Start', value: 50000 }, { name: 'Y1', value: 65000 }, { name: 'Y2', value: 85000 },
    { name: 'Y3', value: 70000 }, { name: 'Now', value: 100234.56 },
  ],
};

export const MOCK_ALL_MARKET_LISTINGS: MarketListing[] = [
    { class: AssetClass.CRYPTO, name: 'Bitcoin', symbol: 'BTC', iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25668/svg/color/btc.svg', price: 69135.80, change24h: 2.5, marketCap: 1.36 * 1e12, volume24h: 25.5 * 1e9, description: 'The first and largest cryptocurrency, known for its decentralized nature and store-of-value properties.', imageUrl: 'https://images.unsplash.com/photo-1621402202275-e91cb6249b6b?q=80&w=800&auto=format&fit=crop' },
    { class: AssetClass.CRYPTO, name: 'Ethereum', symbol: 'ETH', iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25668/svg/color/eth.svg', price: 3456.78, change24h: -1.2, marketCap: 415.2 * 1e9, volume24h: 15.2 * 1e9, description: 'A programmable blockchain that enables smart contracts and decentralized applications (dApps).', imageUrl: 'https://images.unsplash.com/photo-1639922557343-45a94e82d3e2?q=80&w=800&auto=format&fit=crop' },
    
    { class: AssetClass.STOCKS, name: 'Apple Inc.', symbol: 'AAPL', iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25668/svg/color/apl.svg', price: 215.50, change24h: 1.8, marketCap: 3.2e12, volume24h: 98.7 * 1e6, description: 'A multinational technology company known for consumer electronics. Profits are generated from capital gains and quarterly dividends.', imageUrl: 'https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?q=80&w=800&auto=format&fit=crop' },
    { class: AssetClass.STOCKS, name: 'Alphabet Inc.', symbol: 'GOOGL', iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25668/svg/color/googl.svg', price: 179.22, change24h: -0.5, marketCap: 2.18e12, volume24h: 25.4 * 1e6, description: 'The parent company of Google, focusing on search, advertising, and cloud computing. Profits are primarily from capital gains.', imageUrl: 'https://images.unsplash.com/photo-1516131206008-dd95a1172ddd?q=80&w=800&auto=format&fit=crop' },
    
    {
        class: AssetClass.REAL_ESTATE,
        name: 'Vanguard Real Estate ETF',
        symbol: 'VNQ',
        pricePerShare: 82.50,
        dividendYield: 4.15,
        ytdReturn: -5.2,
        description: 'Invest in a diversified portfolio of commercial properties across the U.S. Profits are generated through regular dividend payments from rental income and potential share price appreciation. Dividends are typically paid quarterly.',
        imageUrl: 'https://images.unsplash.com/photo-1582462105942-7ef77b73852d?q=80&w=800&auto=format&fit=crop'
    },
    {
        class: AssetClass.RENTALS,
        name: 'Arrived Homes - The Oakley',
        symbol: 'ARR-OAK',
        pricePerShare: 10.00,
        rentalYield: 5.8,
        propertyType: 'Single-Family Rental',
        description: 'Invest in fractional ownership of a rental property. Earn passive income from monthly rent and benefit from potential property appreciation. This is a long-term, illiquid investment.',
        imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=800&auto=format&fit=crop'
    },
     {
        class: AssetClass.COMMODITIES,
        name: 'SPDR Gold Shares',
        symbol: 'GLD',
        spotPrice: 218.45,
        change24h: 0.9,
        assetType: 'ETF',
        description: 'Gain exposure to the price of gold without holding the physical metal. This ETF tracks the spot price of gold bullion, offering a liquid way to invest in this traditional store of value.',
        imageUrl: 'https://images.unsplash.com/photo-1589763742289-5322536835a6?q=80&w=800&auto=format&fit=crop'
    },
     {
        class: AssetClass.COMMODITIES,
        name: 'WTI Crude Oil Futures',
        symbol: 'CL=F',
        spotPrice: 80.50,
        change24h: -1.5,
        assetType: 'Futures',
        description: 'Speculate on the future price of West Texas Intermediate crude oil. This is a high-risk investment suitable for experienced traders, with profits generated from price movements.',
        imageUrl: 'https://images.unsplash.com/photo-1619623632332-291de58a8a43?q=80&w=800&auto=format&fit=crop'
    },
     {
        class: AssetClass.COLLECTIBLES,
        name: 'Masterworks Art Fund',
        symbol: 'ART-F',
        pricePerCarat: 0, // Not applicable
        ytdReturn: 12.1,
        assetType: 'Fund',
        description: 'A fund that invests in a diversified portfolio of blue-chip art. Provides exposure to the art market, with returns generated from the appreciation of the underlying assets, realized upon sale.',
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop'
    },
    {
        class: AssetClass.RETIREMENT,
        name: 'S&P 500 Index Fund',
        symbol: 'VFINX',
        nav: 495.30,
        expenseRatio: 0.14,
        ytdReturn: 15.1,
        description: 'Track the performance of the 500 largest U.S. companies. As a long-term investment, profits are realized through capital gains when you eventually sell your shares, typically in retirement.',
        imageUrl: 'https://images.unsplash.com/photo-1628233342774-629a4a754cda?q=80&w=800&auto=format&fit=crop'
    },
    {
        class: AssetClass.BUSINESS,
        name: 'Perplexity Ventures Fund I',
        symbol: 'PVF-I',
        minInvestment: 50000,
        targetIRR: 25,
        fundSize: 100 * 1e6, // $100M
        description: 'An early-stage venture capital fund investing in disruptive AI startups. This is a high-risk, illiquid investment. Returns are realized upon successful "exit" events (like an IPO or acquisition) of portfolio companies, typically after a 5-10 year lock-up period.',
        imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop'
    }
];

export const MOCK_WATCHLIST_SYMBOLS = ['BTC', 'ETH', 'AAPL', 'VNQ'];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', title: 'BTC Price Alert', message: 'Bitcoin has reached $70,000.', timestamp: '2024-07-29T11:00:00Z', read: false },
  { id: '2', title: 'Deposit Confirmed', message: 'Your deposit of 10,000 USDC has been confirmed.', timestamp: '2024-07-28T15:05:00Z', read: false },
  { id: '3', title: 'ETH Withdrawal', message: 'Withdrawal of 2 ETH to external wallet was successful.', timestamp: '2024-07-27T13:00:00Z', read: true },
];

export const MOCK_MARKET_INDEXES: MarketIndex[] = [
    { name: 'U.S. Real Estate', value: '2.1%', change24h: 0.1, icon: 'building-office' },
    { name: 'Global Equities', value: '1.2%', change24h: -0.3, icon: 'globe-alt' },
];

export const MOCK_USER = {
    id: 'user-alex-123',
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    avatarUrl: 'https://i.pravatar.cc/100?u=alex',
    memberSince: '2022-01-15',
};

export const MOCK_PLATFORM_USERS: PlatformUser[] = [
    { id: 'user-alex-123', name: 'Alex Doe', email: 'alex.doe@example.com', avatarUrl: 'https://i.pravatar.cc/100?u=alex', status: 'Active', lastLogin: '2024-07-30T10:00:00Z', totalValue: 100234.56 },
    { id: 'user-jane-456', name: 'Jane Smith', email: 'jane.smith@example.com', avatarUrl: 'https://i.pravatar.cc/100?u=jane', status: 'Active', lastLogin: '2024-07-29T15:30:00Z', totalValue: 250678.12 },
    { id: 'user-sam-789', name: 'Sam Wilson', email: 'sam.wilson@example.com', avatarUrl: 'https://i.pravatar.cc/100?u=sam', status: 'Inactive', lastLogin: '2024-06-15T11:00:00Z', totalValue: 15234.90 },
    { id: 'user-max-012', name: 'Max Power', email: 'max.power@example.com', avatarUrl: 'https://i.pravatar.cc/100?u=max', status: 'Suspended', lastLogin: '2024-07-20T09:00:00Z', totalValue: 5432.00 },
];