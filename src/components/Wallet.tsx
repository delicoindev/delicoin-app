'use client'

import { useWallet, DELI_ASA_ID } from '@/providers/WalletProvider'

export default function Wallet() {
  const { 
    address, 
    isConnected, 
    isConnecting, 
    deliBalance, 
    algoBalance,
    connect, 
    disconnect, 
    error 
  } = useWallet()

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-6)}`
  }

  return (
    <section id="wallet" className="section wallet-section">
      <div className="container">
        <div className="wallet-grid">
          <div className="wallet-visual">
            <div className="balance-card">
              {isConnected ? (
                <>
                  <div className="balance-header">
                    <span className="wallet-badge">Connected</span>
                    <span className="wallet-address">{formatAddress(address!)}</span>
                  </div>
                  <div className="balance-row">
                    <div className="balance-item">
                      <span className="balance-amount">{deliBalance.toLocaleString()}</span>
                      <span className="balance-label">DELI</span>
                    </div>
                    <div className="balance-item">
                      <span className="balance-amount">{algoBalance.toFixed(4)}</span>
                      <span className="balance-label">ALGO</span>
                    </div>
                  </div>
                  <button className="btn btn-secondary btn-block" onClick={disconnect}>
                    Disconnect Wallet
                  </button>
                </>
              ) : (
                <>
                  <div className="balance-header">
                    <span className="wallet-badge">Not Connected</span>
                  </div>
                  <div className="connect-prompt">
                    <h3>Connect Your Wallet</h3>
                    <p>Connect Pera Wallet to view your DELI balance and make redemptions</p>
                    <button 
                      className="btn btn-primary btn-lg btn-block" 
                      onClick={connect}
                      disabled={isConnecting}
                    >
                      {isConnecting ? 'Connecting...' : 'Connect Pera Wallet'}
                    </button>
                    {error && <p className="error-text">{error}</p>}
                  </div>
                </>
              )}
            </div>
            
            <div className="optin-info">
              <h4>Don't have DELI yet?</h4>
              <p>Opt-in to add Deli Coin to your wallet:</p>
              <ol>
                <li>Open Pera Wallet app</li>
                <li>Tap "+" or "Add Assets"</li>
                <li>Search for <code>Deli Coin</code> or ASA ID: <code>{DELI_ASA_ID}</code></li>
                <li>Tap "Opt-In"</li>
              </ol>
              <div className="optin-links">
                <a href="https://perawallet.app/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  Get Pera Wallet
                </a>
                <a href="https://allo.info/asset/408177774" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  View on Allo.info
                </a>
              </div>
            </div>
          </div>
          
          <div className="wallet-content">
            <h2>Get Deli Coin</h2>
            <p>
              Ready to start earning? Here's everything you need to add Deli Coin to your wallet.
            </p>
            
            <div className="method-cards">
              <div className="method-card">
                <div className="method-number">1</div>
                <h3>Swap on Tinyman</h3>
                <p>Trade ALGO for DELI on Tinyman, the largest Algorand DEX.</p>
                <a 
                  href="https://app.tinyman.org/?asset_in=0&asset_out=408177774" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Open Tinyman Swap →
                </a>
              </div>
              
              <div className="method-card">
                <div className="method-number">2</div>
                <h3>Earn at the Shop</h3>
                <p>Purchase items at Towne &amp; Country Cheese Shoppe in St. Marys, Ontario to earn Deli Coin rewards.</p>
                <p className="method-note">
                  Ask about our loyalty program!
                </p>
              </div>
              
              <div className="method-card">
                <div className="method-number">3</div>
                <h3>Other Wallets</h3>
                <p>Deli Coin works with any Algorand-compatible wallet.</p>
                <ul className="wallet-list">
                  <li><strong>Exodus</strong> - Multi-crypto wallet</li>
                  <li><strong>Defly</strong> - Algorand-focused mobile wallet</li>
                  <li><strong>WalletConnect</strong> - Connect any supported wallet</li>
                </ul>
                <p className="method-note">
                  ASA ID: <code>{DELI_ASA_ID}</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .wallet-section {
          background: var(--color-cream);
        }
        
        .wallet-grid {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: var(--space-3xl);
          align-items: start;
        }
        
        .wallet-visual {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
        }
        
        .balance-card {
          background: white;
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
          box-shadow: var(--shadow-md);
        }
        
        .balance-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-lg);
        }
        
        .wallet-badge {
          background: var(--color-green);
          color: white;
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 600;
        }
        
        .wallet-address {
          font-family: var(--font-mono);
          font-size: 0.875rem;
          color: var(--color-muted);
        }
        
        .balance-row {
          display: flex;
          gap: var(--space-xl);
          margin-bottom: var(--space-lg);
        }
        
        .balance-item {
          flex: 1;
          text-align: center;
        }
        
        .balance-amount {
          display: block;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-dark);
        }
        
        .balance-label {
          font-size: 0.875rem;
          color: var(--color-muted);
        }
        
        .connect-prompt {
          text-align: center;
          padding: var(--space-lg) 0;
        }
        
        .connect-prompt h3 {
          margin-bottom: var(--space-sm);
          color: var(--color-dark);
        }
        
        .connect-prompt p {
          color: var(--color-muted);
          margin-bottom: var(--space-lg);
        }
        
        .error-text {
          color: var(--color-red);
          font-size: 0.875rem;
          margin-top: var(--space-md);
        }
        
        .btn-block {
          width: 100%;
        }
        
        .btn-lg {
          padding: var(--space-md) var(--space-lg);
          font-size: 1rem;
        }
        
        .optin-info {
          background: var(--color-white);
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
        }
        
        .optin-info h4 {
          margin-bottom: var(--space-sm);
          color: var(--color-dark);
        }
        
        .optin-info p {
          color: var(--color-muted);
          margin-bottom: var(--space-sm);
        }
        
        .optin-info ol {
          margin: var(--space-md) 0;
          padding-left: var(--space-lg);
        }
        
        .optin-info li {
          margin-bottom: var(--space-xs);
          color: var(--color-dark);
        }
        
        .optin-info code {
          background: var(--color-cream);
          padding: 2px 6px;
          border-radius: var(--radius-sm);
          font-family: var(--font-mono);
          font-size: 0.875rem;
        }
        
        .optin-links {
          display: flex;
          gap: var(--space-md);
          margin-top: var(--space-lg);
        }
        
        .wallet-content h2 {
          color: var(--color-red);
          margin-bottom: var(--space-md);
        }
        
        .method-cards {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
          margin-top: var(--space-xl);
        }
        
        .method-card {
          background: var(--color-white);
          padding: var(--space-xl);
          border-radius: var(--radius-lg);
          position: relative;
        }
        
        .method-number {
          position: absolute;
          top: -10px;
          left: var(--space-xl);
          background: var(--color-gold);
          color: var(--color-dark);
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }
        
        .method-card h3 {
          margin-top: var(--space-sm);
          margin-bottom: var(--space-sm);
          color: var(--color-dark);
        }
        
        .method-card p {
          color: var(--color-muted);
          margin-bottom: var(--space-md);
        }
        
        .method-note {
          font-size: 0.875rem;
          color: var(--color-muted);
          margin-top: var(--space-md);
        }
        
        .wallet-list {
          list-style: none;
          padding: 0;
        }
        
        .wallet-list li {
          padding: var(--space-sm) 0;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        
        .btn-outline {
          background: transparent;
          border: 2px solid var(--color-red);
          color: var(--color-red);
        }
        
        .btn-outline:hover {
          background: var(--color-red);
          color: white;
        }
        
        @media (max-width: 968px) {
          .wallet-grid {
            grid-template-columns: 1fr;
          }
          
          .optin-links {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  )
}