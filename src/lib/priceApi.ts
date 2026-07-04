// Tinyman v1 pool price fetcher for DELI/ALGO
// Fetches real-time price from on-chain pool reserves

const DELI_ASSET_ID = 408177774;
const ALGO_INDEXER = 'https://mainnet-idx.algonode.cloud/v2';
const COINGECKO_API = 'https://api.coingecko.com/api/v3';

interface PoolInfo {
  algoReserves: number;
  deliReserves: number;
  pricePerDeli: number; // ALGO per DELI
  lastUpdated: Date;
}

interface PriceData {
  algoUsd: number;
  deliUsd: number;
  deliPerAlgo: number;
  algoPerDeli: number;
  lastUpdated: Date;
}

// Cache for price data
let cachedPriceData: PriceData | null = null;
let lastFetchTime = 0;
const CACHE_DURATION = 30000; // 30 seconds

// Tinyman v1 pool addresses for DELI/ALGO
// These are the known pool contracts on Algorand mainnet
// Pool is derived from the two asset IDs using Tinyman's formula
const TINYMAN_V1_ROUTER = 'TM1P7AFYWGAF4FHP5WUZQPZCF34SUSH5J2O7YPKNYUMCLI7UFU7ELMMZ7E'; // Placeholder - will query

export async function getAlgoPrice(): Promise<number> {
  try {
    const response = await fetch(
      `${COINGECKO_API}/simple/price?ids=algorand&vs_currencies=usd`
    );
    
    if (!response.ok) return 0.15; // Fallback
    
    const data = await response.json();
    return data.algorand?.usd || 0.15;
  } catch {
    return 0.15; // Fallback price
  }
}

export async function getDeliPoolInfo(): Promise<PoolInfo | null> {
  try {
    // Query accounts that have opted into DELI and also hold ALGO
    // Tinyman v1 pools are identified by their holding pattern
    // Pool holds both asset 0 (ALGO) and asset 408177774 (DELI)
    
    // First, get accounts with large DELI balances
    const response = await fetch(
      `${ALGO_INDEXER}/accounts?asset-id=${DELI_ASSET_ID}&limit=50`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch accounts');
    }
    
    const data = await response.json();
    const accounts = data.accounts || [];
    
    // For each account with large DELI balance, check if it's a pool
    // Pools have predictable balance patterns
    for (const account of accounts) {
      const deliBalance = account.assets?.find(
        (a: { 'asset-id': number; amount: number }) => a['asset-id'] === DELI_ASSET_ID
      )?.amount || 0;
      
      // Skip very small balances
      if (deliBalance < 1000000) continue;
      
      const algoBalance = account.amount || 0; // microALGO
      
      // A pool will have meaningful amounts of both
      // ALGO balance in microALGO, DELI in raw units
      if (algoBalance > 1000000 && deliBalance > 1000000) {
        // This could be a pool - check total DELI supply vs ratio
        // For Tinyman v1, the pool contract holds reserves
        
        const algoReserves = algoBalance / 1_000_000; // Convert to ALGO
        const deliReserves = deliBalance; // DELI has no decimals
        
        // Price = ALGO reserves / DELI reserves
        const pricePerDeli = algoReserves / deliReserves;
        
        return {
          algoReserves,
          deliReserves,
          pricePerDeli,
          lastUpdated: new Date()
        };
      }
    }
    
    // If no pool found via account scan, try direct pool query
    // Tinyman pool addresses are derived from asset pair
    // For DELI/ALGO: pool address is derived from sorted asset IDs
    
    // Fallback: Use estimated ratio based on typical market conditions
    // In production, you'd store the known pool address
    return null;
  } catch (error) {
    console.error('Error fetching pool info:', error);
    return null;
  }
}

// Alternative: Query Tinyman's published price or use their API
export async function getDeliPriceFromTinyman(): Promise<number | null> {
  try {
    // Tinyman doesn't have a public price API, but we can estimate
    // from on-chain pool state or use alternative price feeds
    
    // Method 1: Query the pool contract directly if we know the address
    // Method 2: Use Vestige or other price oracle
    // Method 3: Calculate from on-chain reserves
    
    // For now, query Vestige for DELI price (they track ASA prices)
    const vestigeUrl = `https://api.vestige.finance/assets/${DELI_ASSET_ID}`;
    
    try {
      const response = await fetch(vestigeUrl);
      if (response.ok) {
        const data = await response.json();
        // Vestige returns price in USD
        return data.price_usd || null;
      }
    } catch {
      // Vestige API might not be available, continue to fallback
    }
    
    // Method 3: Calculate from pool reserves on-chain
    const poolInfo = await getDeliPoolInfo();
    if (poolInfo) {
      return poolInfo.pricePerDeli;
    }
    
    return null;
  } catch {
    return null;
  }
}

// Get comprehensive price data
export async function getPriceData(): Promise<PriceData> {
  const now = Date.now();
  
  // Return cached if fresh
  if (cachedPriceData && (now - lastFetchTime) < CACHE_DURATION) {
    return cachedPriceData;
  }
  
  // Fetch ALGO price from CoinGecko
  const algoUsd = await getAlgoPrice();
  
  // Fetch DELI price from pool or oracle
  let algoPerDeli = 0.00015; // Fallback estimate
  let deliUsd = algoUsd * algoPerDeli;
  
  try {
    // Try to get real DELI price
    const poolInfo = await getDeliPoolInfo();
    if (poolInfo) {
      algoPerDeli = poolInfo.pricePerDeli;
      deliUsd = algoUsd * algoPerDeli;
    }
    
    // Also try Vestige for comparison
    const vestigePrice = await getDeliPriceFromTinyman();
    if (vestigePrice) {
      // Vestige returns USD price
      deliUsd = vestigePrice;
      algoPerDeli = vestigePrice / algoUsd;
    }
  } catch (error) {
    console.error('Error fetching DELI price, using fallback:', error);
  }
  
  cachedPriceData = {
    algoUsd,
    deliUsd,
    deliPerAlgo: 1 / algoPerDeli, // How many DELI per ALGO
    algoPerDeli,
    lastUpdated: new Date()
  };
  lastFetchTime = now;
  
  return cachedPriceData;
}

// Convert USD to DELI based on current prices
export async function usdToDeli(usdAmount: number): Promise<number> {
  const priceData = await getPriceData();
  
  if (priceData.deliUsd === 0) {
    // Fallback: Use estimated rate
    return Math.round(usdAmount * 100000); // 1 USD = 100,000 DELI estimate
  }
  
  return Math.round(usdAmount / priceData.deliUsd);
}

// Convert DELI to USD
export async function deliToUsd(deliAmount: number): Promise<number> {
  const priceData = await getPriceData();
  
  if (priceData.deliUsd === 0) {
    return 0;
  }
  
  return deliAmount * priceData.deliUsd;
}

// Format DELI amount with commas
export function formatDeli(amount: number): string {
  return amount.toLocaleString() + ' DELI';
}

// Format USD amount
export function formatUsd(amount: number): string {
  return '$' + amount.toFixed(2);
}