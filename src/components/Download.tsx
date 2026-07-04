'use client'

import { useState, useEffect } from 'react'

export default function Download() {
  const [os, setOs] = useState<'android' | 'ios' | 'unknown'>('unknown')
  const [showQR, setShowQR] = useState(false)

  useEffect(() => {
    // Detect OS
    const ua = navigator.userAgent.toLowerCase()
    if (ua.includes('android')) {
      setOs('android')
    } else if (ua.includes('iphone') || ua.includes('ipad')) {
      setOs('ios')
    }
  }, [])

  return (
    <section id="download" className="download-section">
      <div className="container">
        <div className="section-header">
          <h2>Download Deli Coin App</h2>
          <p className="subtitle">Manage your DELI on the go</p>
        </div>

        <div className="download-grid">
          {/* Android */}
          <div className="download-card">
            <div className="platform-icon">🤖</div>
            <h3>Android</h3>
            <p className="version">Version 1.0.0 • ~15 MB</p>
            
            <a 
              href="/downloads/delicoin-android.apk" 
              className="btn btn-primary btn-block"
              download
            >
              Download APK
            </a>
            
            <button 
              className="btn btn-secondary btn-block"
              onClick={() => setShowQR(!showQR)}
            >
              {showQR ? 'Hide QR Code' : 'Scan to Download'}
            </button>

            {showQR && (
              <div className="qr-container">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent('https://delicoin.app/downloads/delicoin-android.apk')}`}
                  alt="Download QR"
                />
                <p className="qr-note">Scan with your phone camera</p>
              </div>
            )}

            <div className="install-steps">
              <h4>Install Instructions</h4>
              <ol>
                <li>Download the APK file</li>
                <li>Open the downloaded file</li>
                <li>If prompted, enable "Install from unknown sources"</li>
                <li>Tap "Install"</li>
                <li>Open Deli Coin and connect your wallet</li>
              </ol>
            </div>
          </div>

          {/* iOS - Coming Soon */}
          <div className="download-card coming-soon">
            <div className="platform-icon">🍎</div>
            <h3>iOS</h3>
            <p className="version">Coming Soon</p>
            
            <button className="btn btn-disabled btn-block" disabled>
              App Store
            </button>

            <p className="note">
              iOS requires App Store distribution. We're working on it!
            </p>

            <div className="notify-me">
              <h4>Get Notified</h4>
              <p>Want to know when the iOS app is ready?</p>
              <a href="https://discord.gg/ThjyCc8V" className="btn btn-secondary btn-block">
                Join Discord
              </a>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="security-notice">
          <h3>🔒 Security First</h3>
          <ul>
            <li><strong>Local-Only Keys:</strong> Your mnemonic never leaves your device</li>
            <li><strong>Secure Storage:</strong> Keys are encrypted using device secure storage</li>
            <li><strong>No Account Required:</strong> Just import your existing Algorand wallet</li>
            <li><strong>Open Source:</strong> Code available for audit</li>
          </ul>
        </div>

        {/* Requirements */}
        <div className="requirements">
          <h3>Requirements</h3>
          <ul>
            <li>Android 8.0 or higher</li>
            <li>Camera (for QR scanning)</li>
            <li>An Algorand wallet with DELI (Pera Wallet, etc.)</li>
            <li>~15 MB storage</li>
          </ul>
        </div>
      </div>

      <style jsx>{`
        .download-section {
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

        .download-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--space-xl);
          margin-bottom: var(--space-2xl);
        }

        .download-card {
          background: var(--color-cream);
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
          text-align: center;
        }

        .download-card.coming-soon {
          opacity: 0.8;
        }

        .platform-icon {
          font-size: 3rem;
          margin-bottom: var(--space-md);
        }

        .download-card h3 {
          color: var(--color-dark);
          margin-bottom: var(--space-sm);
        }

        .version {
          color: var(--color-muted);
          font-size: 0.875rem;
          margin-bottom: var(--space-lg);
        }

        .btn-block {
          display: block;
          width: 100%;
          margin-bottom: var(--space-md);
        }

        .btn-disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .qr-container {
          margin: var(--space-lg) 0;
        }

        .qr-container img {
          border-radius: var(--radius-md);
        }

        .qr-note {
          font-size: 0.75rem;
          color: var(--color-muted);
          margin-top: var(--space-sm);
        }

        .install-steps, .notify-me {
          text-align: left;
          margin-top: var(--space-lg);
          padding-top: var(--space-lg);
          border-top: 1px solid rgba(0,0,0,0.1);
        }

        .install-steps h4, .notify-me h4 {
          color: var(--color-dark);
          margin-bottom: var(--space-sm);
        }

        .install-steps ol, .note {
          font-size: 0.875rem;
          color: var(--color-muted);
          padding-left: var(--space-md);
        }

        .install-steps li {
          margin-bottom: var(--space-xs);
        }

        .security-notice, .requirements {
          background: var(--color-cream);
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
          margin-top: var(--space-xl);
        }

        .security-notice h3, .requirements h3 {
          color: var(--color-dark);
          margin-bottom: var(--space-md);
        }

        .security-notice ul, .requirements ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .security-notice li, .requirements li {
          padding: var(--space-sm) 0;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }

        .security-notice li:last-child, .requirements li:last-child {
          border-bottom: none;
        }

        .security-notice strong {
          color: var(--color-dark);
        }

        @media (max-width: 768px) {
          .download-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}