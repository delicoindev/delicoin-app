'use client'

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Download Pera Wallet',
      description: 'Get the free Algorand wallet app on iOS or Android. Create or import your wallet in seconds.',
      icon: '📱',
      link: 'https://perawallet.app/'
    },
    {
      number: '02',
      title: 'Opt-In to Deli Coin',
      description: 'Search for "Deli Coin" or ASA #408177774 in Pera Wallet and tap "Opt-In" to add it to your wallet.',
      icon: '✅',
      link: 'https://allo.info/asset/408177774'
    },
    {
      number: '03',
      title: 'Shop & Earn',
      description: 'Make purchases at Towne and Country Cheese Shoppe and earn DELI with every transaction.',
      icon: '🛒',
      link: 'https://thecheeseshoppe.ca'
    },
    {
      number: '04',
      title: 'Redeem Rewards',
      description: 'Use your DELI for discounts, exclusive products, or special offers at participating merchants.',
      icon: '🎁',
      link: null
    }
  ]

  return (
    <section id="how-it-works" className="section how-it-works">
      <div className="container">
        <div className="section-title">
          <h2>How It Works</h2>
          <p>Start earning Deli Coin in four simple steps</p>
        </div>
        
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={step.number} className="step-card">
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {step.link && (
                <a 
                  href={step.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="step-link"
                >
                  Learn More →
                </a>
              )}
            </div>
          ))}
        </div>
        
        <div className="wallet-prompt">
          <h3>Don't have a wallet yet?</h3>
          <p>Download Pera Wallet — the best way to store, send, and receive Algorand assets.</p>
          <div className="wallet-buttons">
            <a href="https://apps.apple.com/app/pera-algo-wallet/id1459824671" target="_blank" rel="noopener noreferrer">
              <img src="/images/app-store.svg" alt="Download on App Store" />
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.algorand.android" target="_blank" rel="noopener noreferrer">
              <img src="/images/google-play.svg" alt="Get it on Google Play" />
            </a>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .how-it-works {
          background: white;
        }
        
        .section-title {
          text-align: center;
          margin-bottom: var(--space-3xl);
        }
        
        .section-title h2 {
          color: var(--color-red);
          margin-bottom: var(--space-sm);
        }
        
        .section-title p {
          color: var(--color-muted);
          font-size: 1.125rem;
        }
        
        .steps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--space-xl);
          margin-bottom: var(--space-3xl);
        }
        
        .step-card {
          position: relative;
          background: var(--color-cream);
          padding: var(--space-xl);
          border-radius: var(--radius-lg);
          text-align: center;
          transition: transform var(--transition-normal);
        }
        
        .step-card:hover {
          transform: translateY(-8px);
        }
        
        .step-number {
          position: absolute;
          top: var(--space-md);
          left: var(--space-md);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--color-gold);
          opacity: 0.5;
        }
        
        .step-icon {
          font-size: 3rem;
          margin-bottom: var(--space-md);
        }
        
        .step-card h3 {
          font-size: 1.25rem;
          margin-bottom: var(--space-sm);
          color: var(--color-dark);
        }
        
        .step-card p {
          color: var(--color-muted);
          font-size: 0.9375rem;
          line-height: 1.6;
        }
        
        .step-link {
          display: inline-block;
          margin-top: var(--space-md);
          color: var(--color-red);
          font-weight: 500;
          text-decoration: none;
        }
        
        .step-link:hover {
          color: var(--color-black);
        }
        
        .wallet-prompt {
          text-align: center;
          padding: var(--space-2xl);
          background: linear-gradient(135deg, var(--color-red) 0%, #8B3A42 100%);
          border-radius: var(--radius-lg);
          color: white;
        }
        
        .wallet-prompt h3 {
          color: white;
          margin-bottom: var(--space-sm);
        }
        
        .wallet-prompt p {
          color: rgba(255,255,255,0.85);
          margin-bottom: var(--space-lg);
        }
        
        .wallet-buttons {
          display: flex;
          gap: var(--space-md);
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .wallet-buttons img {
          height: 44px;
          border-radius: var(--radius-sm);
        }
      `}</style>
    </section>
  )
}