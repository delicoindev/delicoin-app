'use client'

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2>About Deli Coin</h2>
            <p className="lead">
              Deli Coin was created in 2021 as a blockchain-based loyalty program for 
              Towne and Country Cheese Shoppe & Deli in St. Marys, Ontario.
            </p>
            <p>
              We believe loyalty rewards should be simple, transparent, and owned by you — 
              not locked in a corporate database. That's why Deli Coin runs on Algorand, 
              one of the world's most efficient and environmentally sustainable blockchains.
            </p>
            
            <div className="features">
              <div className="feature">
                <div className="feature-icon">🔒</div>
                <div>
                  <h4>Trustless</h4>
                  <p>No clawback, no freeze. Your coins, your wallet, your control.</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">💚</div>
                <div>
                  <h4>Eco-Friendly</h4>
                  <p>Algorand is carbon negative. Your rewards don't cost the planet.</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">⚡</div>
                <div>
                  <h4>Instant</h4>
                  <p>Transactions finalize in under 4 seconds. No waiting, no uncertainty.</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">💰</div>
                <div>
                  <h4>Low Cost</h4>
                  <p>Transaction fees are ~$0.001. Practically free to send and receive.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="tech-specs">
              <h3>Token Specifications</h3>
              <table className="specs-table">
                <tbody>
                  <tr>
                    <td>Asset Name</td>
                    <td>Deli Coin</td>
                  </tr>
                  <tr>
                    <td>Unit/Ticker</td>
                    <td>DELI</td>
                  </tr>
                  <tr>
                    <td>ASA ID</td>
                    <td>408177774</td>
                  </tr>
                  <tr>
                    <td>Total Supply</td>
                    <td>10,000,000</td>
                  </tr>
                  <tr>
                    <td>Decimals</td>
                    <td>0 (whole tokens)</td>
                  </tr>
                  <tr>
                    <td>Created</td>
                    <td>November 9, 2021</td>
                  </tr>
                  <tr>
                    <td>Clawback</td>
                    <td>Disabled ✓</td>
                  </tr>
                  <tr>
                    <td>Freeze</td>
                    <td>Disabled ✓</td>
                  </tr>
                  <tr>
                    <td>Verified</td>
                    <td>Yes (Pera Wallet)</td>
                  </tr>
                  <tr>
                    <td>Network</td>
                    <td>Algorand MainNet</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .about-section {
          background: linear-gradient(180deg, #fff 0%, var(--color-cream) 100%);
        }
        
        .about-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: var(--space-3xl);
          align-items: start;
        }
        
        .about-content h2 {
          color: var(--color-red);
          margin-bottom: var(--space-lg);
        }
        
        .lead {
          font-size: 1.25rem;
          color: var(--color-dark);
          margin-bottom: var(--space-lg);
        }
        
        .features {
          display: grid;
          gap: var(--space-lg);
          margin-top: var(--space-xl);
        }
        
        .feature {
          display: flex;
          gap: var(--space-md);
          align-items: flex-start;
        }
        
        .feature-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }
        
        .feature h4 {
          font-size: 1rem;
          margin-bottom: var(--space-xs);
          color: var(--color-dark);
        }
        
        .feature p {
          font-size: 0.9375rem;
          color: var(--color-muted);
          margin: 0;
        }
        
        .tech-specs {
          background: var(--color-dark);
          color: white;
          padding: var(--space-xl);
          border-radius: var(--radius-lg);
        }
        
        .tech-specs h3 {
          color: var(--color-gold);
          margin-bottom: var(--space-lg);
          font-size: 1.25rem;
        }
        
        .specs-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .specs-table td {
          padding: var(--space-sm) 0;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        
        .specs-table td:first-child {
          color: rgba(255,255,255,0.6);
          font-size: 0.875rem;
        }
        
        .specs-table td:last-child {
          text-align: right;
          font-weight: 500;
          font-family: var(--font-mono);
          font-size: 0.875rem;
        }
        
        @media (max-width: 968px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
          
          .tech-specs {
            order: -1;
          }
        }
      `}</style>
    </section>
  )
}