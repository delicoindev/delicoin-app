'use client'

import { useEffect, useState } from 'react'

interface AssetData {
  total: number
  holders: number
  created: string
}

export default function Stats() {
  const [data, setData] = useState<AssetData>({
    total: 10000000,
    holders: 100,
    created: 'Nov 9, 2021'
  })

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🪙</div>
            <div className="stat-value">{data.total.toLocaleString()}</div>
            <div className="stat-label">Total Supply</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-value">{data.holders}+</div>
            <div className="stat-label">Holders</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-value">&lt;1s</div>
            <div className="stat-label">Transaction Time</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">🌱</div>
            <div className="stat-value">0</div>
            <div className="stat-label">Carbon Footprint</div>
          </div>
        </div>
        
        <div className="blockchain-info">
          <h3>Built on Algorand</h3>
          <p>
            Deli Coin runs on the Algorand blockchain — fast, secure, and environmentally sustainable. 
            With instant finality and near-zero fees, it's the perfect foundation for loyalty rewards.
          </p>
          <div className="tech-badges">
            <span className="tech-badge">Instant Finality</span>
            <span className="tech-badge">Low Fees (~$0.001)</span>
            <span className="tech-badge">Carbon Negative</span>
            <span className="tech-badge">10,000+ TPS</span>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .stats-section {
          padding: var(--space-3xl) 0;
          background: linear-gradient(180deg, var(--color-white) 0%, var(--color-cream) 100%);
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--space-lg);
          margin-bottom: var(--space-3xl);
        }
        
        .stat-card {
          text-align: center;
          padding: var(--space-xl);
          background: white;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
          transition: transform var(--transition-normal);
        }
        
        .stat-card:hover {
          transform: translateY(-5px);
        }
        
        .stat-icon {
          font-size: 2.5rem;
          margin-bottom: var(--space-md);
        }
        
        .stat-value {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--color-red);
          margin-bottom: var(--space-xs);
        }
        
        .stat-label {
          font-size: 0.875rem;
          color: var(--color-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        .blockchain-info {
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
        }
        
        .blockchain-info h3 {
          color: var(--color-red);
          margin-bottom: var(--space-md);
        }
        
        .blockchain-info p {
          color: var(--color-muted);
          margin-bottom: var(--space-lg);
        }
        
        .tech-badges {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
          justify-content: center;
        }
        
        .tech-badge {
          background: var(--color-red);
          color: white;
          padding: var(--space-xs) var(--space-md);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
        }
      `}</style>
    </section>
  )
}