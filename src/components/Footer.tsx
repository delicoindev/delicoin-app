'use client'

export default function Footer() {
  const links = {
    ecosystem: [
      { label: 'Pera Wallet', href: 'https://perawallet.app/' },
      { label: 'Algorand', href: 'https://algorand.co/' },
      { label: 'Tinyman DEX', href: 'https://tinyman.org/' },
      { label: 'Vestige Explorer', href: 'https://vestige.fi/' },
    ],
    resources: [
      { label: 'Pera Explorer', href: 'https://explorer.perawallet.io/assets/408177774/' },
      { label: 'Allo.info', href: 'https://allo.info/asset/408177774' },
      { label: 'Algorand Docs', href: 'https://algorand.co/developers' },
    ],
    community: [
      { label: 'Twitter/X', href: 'https://twitter.com/DeliCoinASA' },
      { label: 'Discord', href: 'https://discord.gg/ThjyCc8V' },
      { label: 'Towne & Country Cheese Shoppe', href: 'https://thecheeseshoppe.ca' },
    ]
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/images/deli-coin-logo.png" alt="Deli Coin" />
              <span>Deli Coin</span>
            </div>
            <p className="footer-description">
              Blockchain loyalty rewards for Towne and Country Cheese Shoppe & Deli.
              Built on Algorand.
            </p>
            <div className="footer-asa">
              <code>ASA #408177774</code>
            </div>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4>Ecosystem</h4>
              <ul>
                {links.ecosystem.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>Resources</h4>
              <ul>
                {links.resources.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="footer-column">
              <h4>Community</h4>
              <ul>
                {links.community.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} Deli Coin. Created by Steven for Towne and Country Cheese Shoppe & Deli.
          </p>
          <p className="disclaimer">
            Deli Coin is an Algorand Standard Asset. This is not financial advice. 
            Please do your own research before participating in any cryptocurrency.
          </p>
        </div>
      </div>
      
      <style jsx>{`
        .footer {
          background: var(--color-dark);
          color: white;
          padding: var(--space-3xl) 0 var(--space-xl);
        }
        
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 2fr;
          gap: var(--space-3xl);
          margin-bottom: var(--space-2xl);
        }
        
        .footer-logo {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          margin-bottom: var(--space-md);
        }
        
        .footer-logo img {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
        }
        
        .footer-logo span {
          font-size: 1.25rem;
          font-weight: 700;
          color: white;
        }
        
        .footer-description {
          color: rgba(255,255,255,0.7);
          margin-bottom: var(--space-md);
          max-width: 300px;
        }
        
        .footer-asa code {
          background: rgba(212, 160, 23, 0.2);
          color: var(--color-gold);
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-sm);
          font-size: 0.875rem;
        }
        
        .footer-links {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-xl);
        }
        
        .footer-column h4 {
          color: var(--color-gold);
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: var(--space-lg);
        }
        
        .footer-column ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .footer-column li {
          margin-bottom: var(--space-sm);
        }
        
        .footer-column a {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          transition: color var(--transition-fast);
        }
        
        .footer-column a:hover {
          color: white;
        }
        
        .footer-bottom {
          padding-top: var(--space-xl);
          border-top: 1px solid rgba(255,255,255,0.1);
          text-align: center;
        }
        
        .copyright {
          color: rgba(255,255,255,0.5);
          font-size: 0.875rem;
          margin-bottom: var(--space-sm);
        }
        
        .disclaimer {
          color: rgba(255,255,255,0.3);
          font-size: 0.75rem;
          max-width: 600px;
          margin: 0 auto;
        }
        
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          
          .footer-links {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </footer>
  )
}