'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  
  return (
    <header className="header">
      <nav className="nav container">
        <Link href="/" className="logo">
          <img 
            src="/images/deli-coin-logo.png" 
            alt="Deli Coin" 
            className="logo-img"
          />
          <span className="logo-text">Deli Coin</span>
        </Link>
        
        <button 
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger"></span>
        </button>
        
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><Link href="#storefront">Store</Link></li>
          <li><Link href="#how-it-works">How It Works</Link></li>
          <li><Link href="#about">About</Link></li>
          <li><Link href="#wallet">Get Wallet</Link></li>
          <li><Link href="#download">Download App</Link></li>
          <li><Link href="#roadmap">Roadmap</Link></li>
          <li>
            <a 
              href="https://twitter.com/DeliCoinASA" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </li>
          <li>
            <a 
              href="https://discord.gg/ThjyCc8V" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.46a.06.06 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.332-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.332-.946 2.418-2.157 2.418z"/>
              </svg>
            </a>
          </li>
        </ul>
      </nav>
      
      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--color-border);
        }
        
        .nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-md) var(--space-lg);
          min-height: 70px;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          text-decoration: none;
        }
        
        .logo-img {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
        }
        
        .logo-text {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-red);
        }
        
        .nav-links {
          display: flex;
          align-items: center;
          gap: var(--space-xl);
          list-style: none;
          margin: 0;
          padding: 0;
        }
        
        .nav-links a {
          color: var(--color-dark);
          text-decoration: none;
          font-weight: 500;
          transition: color var(--transition-fast);
        }
        
        .nav-links a:hover {
          color: var(--color-red);
        }
        
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: var(--radius-full);
          background: transparent;
          transition: background var(--transition-fast);
        }
        
        .social-link:hover {
          background: var(--color-red);
          color: white;
        }
        
        .menu-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: var(--space-sm);
        }
        
        .hamburger {
          display: block;
          width: 24px;
          height: 2px;
          background: var(--color-dark);
          position: relative;
        }
        
        .hamburger::before,
        .hamburger::after {
          content: '';
          position: absolute;
          width: 24px;
          height: 2px;
          background: var(--color-dark);
          left: 0;
        }
        
        .hamburger::before { top: -8px; }
        .hamburger::after { top: 8px; }
        
        @media (max-width: 768px) {
          .menu-toggle {
            display: block;
          }
          
          .nav-links {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background: var(--color-white);
            flex-direction: column;
            padding: var(--space-lg);
            gap: var(--space-md);
            transform: translateY(-100%);
            opacity: 0;
            pointer-events: none;
            transition: all var(--transition-normal);
          }
          
          .nav-links.open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
          }
        }
      `}</style>
    </header>
  )
}