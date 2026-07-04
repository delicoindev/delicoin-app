'use client'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <div className="badge-hero">
            <span className="badge">✓ Verified on Pera Wallet</span>
          </div>
          
          <h1>
            Earn Rewards<br />
            <span className="highlight">Every Time You Shop</span>
          </h1>
          
          <p className="hero-description">
            Deli Coin is a blockchain loyalty token that rewards you for shopping at 
            Towne and Country Cheese Shoppe. Earn DELI on every purchase and 
            redeem for exclusive rewards.
          </p>
          
          <div className="hero-actions">
            <a 
              href="https://perawallet.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.5 12c0 4.14-3.36 7.5-7.5 7.5S4.5 16.14 4.5 12 7.86 4.5 12 4.5s7.5 3.36 7.5 7.5zm-15 0c0 4.14 3.36 7.5 7.5 7.5s7.5-3.36 7.5-7.5-3.36-7.5-7.5-7.5-7.5 3.36-7.5 7.5zm7.5-5.5c-3.04 0-5.5 2.46-5.5 5.5s2.46 5.5 5.5 5.5 5.5-2.46 5.5-5.5-2.46-5.5-5.5-5.5z"/>
              </svg>
              Get Pera Wallet
            </a>
            <a 
              href="https://allo.info/asset/408177774" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-secondary btn-lg"
            >
              View on Explorer
            </a>
          </div>
          
          <div className="hero-asa">
            <code>ASA #408177774</code>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="coin-display">
            <img 
              src="/images/deli-coin-logo.png" 
              alt="Deli Coin" 
              className="coin-img"
            />
            <div className="coin-glow"></div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 120px;
          padding-bottom: var(--space-3xl);
          background: linear-gradient(135deg, var(--color-white) 0%, #fff5f5 50%, #ffeaea 100%);
          position: relative;
          overflow: hidden;
        }
        
        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 20% 80%, rgba(196, 30, 58, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(0, 0, 0, 0.05) 0%, transparent 50%);
          pointer-events: none;
        }
        
        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          align-items: center;
          position: relative;
          z-index: 1;
        }
        
        .hero-text {
          max-width: 540px;
        }
        
        .badge-hero {
          margin-bottom: var(--space-lg);
        }
        
        .badge {
          background: var(--color-red);
          color: white;
          font-size: 0.875rem;
        }
        
        h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          line-height: 1.1;
          margin-bottom: var(--space-lg);
          color: var(--color-dark);
        }
        
        .highlight {
          color: var(--color-red);
          display: block;
        }
        
        .hero-description {
          font-size: 1.125rem;
          color: var(--color-muted);
          margin-bottom: var(--space-xl);
          line-height: 1.7;
        }
        
        .hero-actions {
          display: flex;
          gap: var(--space-md);
          margin-bottom: var(--space-lg);
          flex-wrap: wrap;
        }
        
        .hero-asa code {
          background: var(--color-dark);
          color: var(--color-gold);
          padding: var(--space-sm) var(--space-md);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
        }
        
        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .coin-display {
          position: relative;
          animation: float 6s ease-in-out infinite;
        }
        
        .coin-img {
          width: 300px;
          height: 300px;
          border-radius: 50%;
          box-shadow: 
            0 20px 40px rgba(196, 30, 58, 0.3),
            0 0 0 10px rgba(196, 30, 58, 0.2),
            0 0 0 20px rgba(196, 30, 58, 0.1);
        }
        
        .coin-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, rgba(196, 30, 58, 0.3) 0%, transparent 70%);
          z-index: -1;
          animation: pulse 4s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.1); }
        }
        
        @media (max-width: 968px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .hero-text {
            max-width: 100%;
          }
          
          .hero-actions {
            justify-content: center;
          }
          
          .coin-img {
            width: 200px;
            height: 200px;
          }
          
          .coin-glow {
            width: 250px;
            height: 250px;
          }
        }
      `}</style>
    </section>
  )
}