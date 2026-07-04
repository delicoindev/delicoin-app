'use client'

import { useEffect, useState } from 'react'
import { useWallet, SHOP_WALLET, DELI_ASA_ID } from '@/providers/WalletProvider'
import { getPriceData, usdToDeli } from '@/lib/priceApi'

// Real menu items from Clover inventory
const MENU_ITEMS = [
  // Sandwiches
  {
    id: 'blt',
    name: 'BLT',
    description: 'Classic bacon, lettuce, and tomato',
    priceUsd: 12.50,
    category: 'Sandwiches'
  },
  {
    id: 'big-kahuna',
    name: 'Big Kahuna',
    description: 'House specialty sandwich',
    priceUsd: 12.50,
    category: 'Sandwiches'
  },
  {
    id: 'reuben',
    name: 'Reuben on Baguette',
    description: 'Corned beef, Swiss, sauerkraut, Thousand Island',
    priceUsd: 12.50,
    category: 'Sandwiches'
  },
  {
    id: 'italian-stallion',
    name: 'Italian Stallion',
    description: 'Loaded Italian-style sandwich',
    priceUsd: 12.50,
    category: 'Sandwiches'
  },
  {
    id: 'the-big-moo',
    name: 'The Big "MOO"',
    description: 'Signature beef sandwich',
    priceUsd: 13.50,
    category: 'Sandwiches'
  },
  {
    id: 'the-clubber',
    name: 'The Clubber',
    description: 'Classic club sandwich stacked high',
    priceUsd: 13.00,
    category: 'Sandwiches'
  },
  // Wraps
  {
    id: 'buffalo-chicken-wrap',
    name: 'Buffalo Chicken Wrap',
    description: 'Spicy buffalo chicken in a fresh wrap',
    priceUsd: 13.95,
    category: 'Wraps'
  },
  {
    id: 'chicken-caesar-wrap',
    name: 'Chicken Caesar Wrap',
    description: 'Grilled chicken, romaine, parmesan, caesar dressing',
    priceUsd: 13.95,
    category: 'Wraps'
  },
  {
    id: 'black-bean-wrap',
    name: 'Black Beanalicious',
    description: 'Vegetarian black bean wrap',
    priceUsd: 13.95,
    category: 'Wraps'
  },
  // Salads
  {
    id: 'garden-salad-sm',
    name: 'Garden Salad (Small)',
    description: 'Fresh seasonal greens',
    priceUsd: 4.99,
    category: 'Salads'
  },
  {
    id: 'caesar-salad-lg',
    name: 'Caesar Salad (Large)',
    description: 'Crisp romaine, housemade croutons, parmesan',
    priceUsd: 12.99,
    category: 'Salads'
  },
  {
    id: 'buffalo-chicken-salad',
    name: 'Buffalo Chicken Salad',
    description: 'Spicy buffalo chicken over fresh greens',
    priceUsd: 15.99,
    category: 'Salads'
  },
  {
    id: 'greek-salad',
    name: 'Greek Salad',
    description: 'Feta, olives, tomatoes, cucumber, red onion',
    priceUsd: 15.99,
    category: 'Salads'
  },
  // Soups
  {
    id: 'soup-small',
    name: 'Soup (Small)',
    description: 'Housemade soup of the day',
    priceUsd: 9.00,
    category: 'Soups'
  },
  {
    id: 'soup-large',
    name: 'Soup (Large)',
    description: 'Housemade soup of the day - large portion',
    priceUsd: 18.00,
    category: 'Soups'
  },
  // Grab & Go
  {
    id: 'baguette',
    name: 'Fresh Baguette',
    description: 'Baked fresh daily',
    priceUsd: 3.99,
    category: 'Grab & Go'
  },
  {
    id: 'stuffed-mushrooms',
    name: 'Stuffed Mushrooms',
    description: 'Bacon, cheese, onions, cream cheese',
    priceUsd: 11.99,
    category: 'Grab & Go'
  },
  {
    id: 'keto-quiche',
    name: 'Keto Crustless Quiche',
    description: 'Low-carb, high flavor',
    priceUsd: 14.00,
    category: 'Grab & Go'
  },
  // Prepared Salads
  {
    id: 'tuna-mac',
    name: 'Tuna Mac Salad',
    description: 'Housemade tuna macaroni salad',
    priceUsd: 8.55,
    category: 'Sides'
  },
  {
    id: 'greek-pasta',
    name: 'Greek Pasta Salad',
    description: 'Mediterranean-style pasta salad',
    priceUsd: 8.55,
    category: 'Sides'
  },
  {
    id: 'potato-salad',
    name: 'Potato Salad',
    description: 'Classic housemade potato salad',
    priceUsd: 7.59,
    category: 'Sides'
  },
  // Desserts
  {
    id: 'butter-tarts',
    name: 'Butter Tarts',
    description: 'Housebaked Canadian classic',
    priceUsd: 3.75,
    category: 'Desserts'
  },
  {
    id: 'brownie-gf',
    name: 'Brownie (GF/Vegan)',
    description: 'Gluten-free and vegan friendly',
    priceUsd: 5.50,
    category: 'Desserts'
  },
  {
    id: 'cookies-2pk',
    name: 'Chocolate Chip Cookies (2 Pack)',
    description: 'Fresh-baked cookies',
    priceUsd: 1.99,
    category: 'Desserts'
  },
  {
    id: 'cheesecake-cherry',
    name: 'Cherry Cheesecake',
    description: 'Housemade cheesecake with cherry topping',
    priceUsd: 10.99,
    category: 'Desserts'
  },
  // Gift Cards
  {
    id: 'gift-25',
    name: 'Gift Card $25',
    description: 'Perfect for gifts and future visits',
    priceUsd: 25.00,
    category: 'Gift Cards'
  },
  {
    id: 'gift-50',
    name: 'Gift Card $50',
    description: 'Great value for cheese lovers',
    priceUsd: 50.00,
    category: 'Gift Cards'
  }
]

interface Item {
  id: string
  name: string
  description: string
  priceUsd: number
  category: string
}

// DELI price constants (will be dynamic in production)
const DELI_PER_USD_FALLBACK = 100000 // 1 USD = 100,000 DELI (fallback rate)

export default function Storefront() {
  const { 
    isConnected, 
    deliBalance, 
    connect, 
    sendDeli, 
    refreshBalances,
    address 
  } = useWallet()
  
  const [algoPrice, setAlgoPrice] = useState<number>(0.15)
  const [deliPrice, setDeliPrice] = useState<number>(0)
  const [deliPerUsd, setDeliPerUsd] = useState<number>(100000) // fallback rate
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  const [showQR, setShowQR] = useState(false)
  const [loading, setLoading] = useState(true)
  const [txPending, setTxPending] = useState(false)
  const [txHash, setTxHash] = useState<string | null>(null)
  const [txError, setTxError] = useState<string | null>(null)

  useEffect(() => {
    fetchPrices()
  }, [])

  async function fetchPrices() {
    try {
      const priceData = await getPriceData()
      setAlgoPrice(priceData.algoUsd)
      setDeliPrice(priceData.deliUsd)
      
      // Calculate DELI per USD for quick conversions
      if (priceData.deliUsd > 0) {
        setDeliPerUsd(1 / priceData.deliUsd)
      }
    } catch (error) {
      console.error('Error fetching prices:', error)
    } finally {
      setLoading(false)
    }
  }

  function calculateDeliPrice(usdPrice: number): number {
    return Math.round(usdPrice * deliPerUsd)
  }

  // Generate QR code for offline transaction (fallback)
  function generateQRData(amount: number): string {
    return `algorand://transaction?asset=${DELI_ASA_ID}&amount=${amount}&receiver=${SHOP_WALLET}&note=Deli%20Coin%20Redemption`
  }

  function getQRCodeUrl(data: string, size = 200): string {
    return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}`
  }

  async function handleRedeem(item: Item) {
    if (!isConnected) {
      setSelectedItem(item)
      setShowQR(true)
      return
    }

    const deliAmount = calculateDeliPrice(item.priceUsd)
    
    if (deliBalance < deliAmount) {
      setTxError(`Insufficient DELI balance. You need ${deliAmount.toLocaleString()} DELI but have ${deliBalance.toLocaleString()}.`)
      setSelectedItem(item)
      setShowQR(true)
      return
    }

    setSelectedItem(item)
    setTxPending(true)
    setTxError(null)
    setTxHash(null)
    setShowQR(true)

    try {
      const hash = await sendDeli(deliAmount, `Redeem: ${item.name}`)
      setTxHash(hash)
      await refreshBalances()
    } catch (err) {
      setTxError(err instanceof Error ? err.message : 'Transaction failed')
    } finally {
      setTxPending(false)
    }
  }

  const categories = [...new Set(MENU_ITEMS.map(item => item.category))]

  return (
    <section id="storefront" className="storefront-section">
      <div className="container">
        <div className="section-header">
          <h2>Redeem Deli Coin</h2>
          <p className="subtitle">Use your DELI to purchase items at market rate</p>
          
          {!loading && (
            <div className="price-display">
              <span className="price-badge">
                1 DELI ≈ ${(deliPrice * algoPrice).toFixed(6)} USD
              </span>
              <span className="price-badge">
                1 ALGO ≈ ${algoPrice.toFixed(4)} USD
              </span>
            </div>
          )}

          {isConnected && (
            <div className="wallet-status">
              <span className="balance-indicator">
                Your Balance: <strong>{deliBalance.toLocaleString()} DELI</strong>
              </span>
            </div>
          )}
        </div>

        {categories.map(category => (
          <div key={category} className="category-section">
            <h3 className="category-title">{category}</h3>
            <div className="items-grid">
              {MENU_ITEMS.filter(item => item.category === category).map(item => {
                const deliAmount = calculateDeliPrice(item.priceUsd)
                const canAfford = !isConnected || deliBalance >= deliAmount
                return (
                  <div key={item.id} className={`item-card ${!canAfford ? 'insufficient' : ''}`}>
                    <div className="item-header">
                      <h4>{item.name}</h4>
                      <span className="usd-price">${item.priceUsd.toFixed(2)}</span>
                    </div>
                    <p className="item-description">{item.description}</p>
                    <div className="item-footer">
                      <span className="deli-price">
                        {loading ? '...' : `${deliAmount.toLocaleString()} DELI`}
                      </span>
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleRedeem(item)}
                        disabled={txPending}
                      >
                        Redeem
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {/* QR Modal / Transaction Status */}
        {showQR && selectedItem && (
          <div className="qr-modal" onClick={() => !txPending && setShowQR(false)}>
            <div className="qr-content" onClick={e => e.stopPropagation()}>
              <button className="close-btn" onClick={() => !txPending && setShowQR(false)}>×</button>
              
              <h3>{selectedItem.name}</h3>
              <p className="qr-amount">
                {calculateDeliPrice(selectedItem.priceUsd).toLocaleString()} DELI
              </p>

              {/* Not connected - show connect button or QR */}
              {!isConnected && (
                <>
                  <p className="qr-instructions">Connect your wallet to pay directly</p>
                  <button className="btn btn-primary btn-lg btn-block" onClick={connect}>
                    Connect Pera Wallet
                  </button>
                  <div className="divider">
                    <span>or scan with Pera Wallet</span>
                  </div>
                  <div className="qr-image">
                    <img 
                      src={getQRCodeUrl(generateQRData(calculateDeliPrice(selectedItem.priceUsd)), 250)} 
                      alt="Scan to pay" 
                    />
                  </div>
                  <p className="qr-note">
                    Scan to send DELI to the shop wallet
                  </p>
                </>
              )}

              {/* Connected - show transaction status */}
              {isConnected && txPending && (
                <div className="tx-status">
                  <div className="spinner"></div>
                  <p>Processing transaction...</p>
                  <p className="tx-note">Please confirm in Pera Wallet</p>
                </div>
              )}

              {/* Transaction success */}
              {isConnected && txHash && (
                <div className="tx-success">
                  <div className="success-icon">✓</div>
                  <p>Transaction Successful!</p>
                  <a 
                    href={`https://allo.info/tx/${txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    View on Allo.info →
                  </a>
                  <button 
                    className="btn btn-primary btn-block"
                    onClick={() => {
                      setShowQR(false)
                      setTxHash(null)
                    }}
                  >
                    Done
                  </button>
                </div>
              )}

              {/* Transaction error */}
              {isConnected && txError && (
                <div className="tx-error">
                  <div className="error-icon">⚠</div>
                  <p>{txError}</p>
                  <button 
                    className="btn btn-secondary btn-block"
                    onClick={() => setTxError(null)}
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="swap-section">
          <h3>Need Deli Coin?</h3>
          <p>Swap ALGO for DELI on Tinyman</p>
          <a 
            href="https://app.tinyman.org/?asset_in=0&asset_out=408177774" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Open Tinyman Swap →
          </a>
        </div>
      </div>

      <style jsx>{`
        .storefront-section {
          padding: var(--space-3xl) 0;
          background: var(--color-white);
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--space-2xl);
        }

        .section-header h2 {
          color: var(--color-red);
          margin-bottom: var(--space-sm);
        }

        .subtitle {
          color: var(--color-muted);
          font-size: 1.125rem;
        }

        .price-display {
          display: flex;
          gap: var(--space-md);
          justify-content: center;
          margin-top: var(--space-lg);
          flex-wrap: wrap;
        }

        .price-badge {
          background: var(--color-cream);
          padding: var(--space-sm) var(--space-md);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--color-dark);
        }

        .wallet-status {
          margin-top: var(--space-lg);
        }

        .balance-indicator {
          background: var(--color-green);
          color: white;
          padding: var(--space-sm) var(--space-lg);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
        }

        .category-section {
          margin-bottom: var(--space-2xl);
        }

        .category-title {
          color: var(--color-black);
          border-bottom: 2px solid var(--color-red);
          padding-bottom: var(--space-sm);
          margin-bottom: var(--space-lg);
        }

        .items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: var(--space-lg);
        }

        .item-card {
          background: var(--color-cream);
          border-radius: var(--radius-lg);
          padding: var(--space-lg);
          transition: transform var(--transition-normal), box-shadow var(--transition-normal);
        }

        .item-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .item-card.insufficient {
          opacity: 0.7;
        }

        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--space-sm);
        }

        .item-header h4 {
          margin: 0;
          color: var(--color-dark);
          font-size: 1.125rem;
        }

        .usd-price {
          color: var(--color-muted);
          font-size: 0.875rem;
        }

        .item-description {
          color: var(--color-muted);
          font-size: 0.875rem;
          margin-bottom: var(--space-md);
        }

        .item-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .deli-price {
          font-weight: 700;
          color: var(--color-red);
          font-size: 1.25rem;
        }

        .qr-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .qr-content {
          background: white;
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
          max-width: 400px;
          width: 90%;
          text-align: center;
          position: relative;
        }

        .close-btn {
          position: absolute;
          top: var(--space-sm);
          right: var(--space-sm);
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--color-muted);
        }

        .qr-content h3 {
          color: var(--color-dark);
          margin-bottom: var(--space-sm);
        }

        .qr-amount {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-red);
          margin-bottom: var(--space-lg);
        }

        .qr-image {
          margin-bottom: var(--space-lg);
        }

        .qr-image img {
          max-width: 100%;
          border-radius: var(--radius-md);
        }

        .qr-instructions {
          font-weight: 600;
          color: var(--color-dark);
          margin-bottom: var(--space-lg);
        }

        .qr-note {
          font-size: 0.875rem;
          color: var(--color-muted);
        }

        .divider {
          display: flex;
          align-items: center;
          margin: var(--space-lg) 0;
          color: var(--color-muted);
        }

        .divider::before,
        .divider::after {
          content: '';
          flex: 1;
          border-bottom: 1px solid var(--color-muted);
        }

        .divider span {
          padding: 0 var(--space-md);
          font-size: 0.875rem;
        }

        .tx-status {
          padding: var(--space-xl) 0;
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid var(--color-cream);
          border-top-color: var(--color-red);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto var(--space-lg);
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .tx-status p {
          color: var(--color-dark);
          margin: var(--space-sm) 0;
        }

        .tx-note {
          font-size: 0.875rem;
          color: var(--color-muted);
        }

        .tx-success, .tx-error {
          padding: var(--space-xl) 0;
        }

        .success-icon, .error-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto var(--space-lg);
          font-size: 2rem;
          font-weight: 700;
        }

        .success-icon {
          background: var(--color-green);
          color: white;
        }

        .error-icon {
          background: var(--color-red);
          color: white;
        }

        .tx-success p, .tx-error p {
          color: var(--color-dark);
          margin-bottom: var(--space-lg);
        }

        .btn-block {
          width: 100%;
          margin-top: var(--space-md);
        }

        .btn-lg {
          padding: var(--space-md) var(--space-lg);
          font-size: 1rem;
        }

        .swap-section {
          text-align: center;
          margin-top: var(--space-3xl);
          padding: var(--space-2xl);
          background: var(--color-cream);
          border-radius: var(--radius-lg);
        }

        .swap-section h3 {
          color: var(--color-black);
          margin-bottom: var(--space-sm);
        }

        .swap-section p {
          color: var(--color-muted);
          margin-bottom: var(--space-lg);
        }

        @media (max-width: 768px) {
          .items-grid {
            grid-template-columns: 1fr;
          }
          
          .price-display {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </section>
  )
}