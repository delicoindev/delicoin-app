'use client'

const roadmapItems = [
  {
    phase: 'Phase 1',
    title: 'Foundation',
    status: 'complete',
    items: [
      'Token creation (ASA #408177774)',
      'Pera Wallet verification',
      'Basic website launch',
      '100+ holders milestone'
    ]
  },
  {
    phase: 'Phase 2', 
    title: 'Website Relaunch',
    status: 'in-progress',
    items: [
      'Professional website redesign',
      'Enhanced documentation',
      'Mobile optimization',
      'SEO improvements'
    ]
  },
  {
    phase: 'Phase 3',
    title: 'Store Integration',
    status: 'planned',
    items: [
      'POS system integration',
      'Automatic DELI distribution',
      'Customer onboarding flow',
      'Staff training'
    ]
  },
  {
    phase: 'Phase 4',
    title: 'Merchant Network',
    status: 'future',
    items: [
      'Partner merchant program',
      'Multi-location support',
      'Redemption system',
      'Loyalty tiers'
    ]
  }
]

export default function Roadmap() {
  return (
    <section id="roadmap" className="section roadmap-section">
      <div className="container">
        <div className="section-title">
          <h2>Roadmap</h2>
          <p>Building the future of blockchain loyalty rewards</p>
        </div>
        
        <div className="timeline">
          {roadmapItems.map((item, index) => (
            <div key={item.phase} className={`timeline-item ${item.status}`}>
              <div className="timeline-marker">
                {item.status === 'complete' && '✓'}
                {item.status === 'in-progress' && '🔄'}
                {item.status === 'planned' && '📋'}
                {item.status === 'future' && '🔮'}
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <span className="timeline-phase">{item.phase}</span>
                  <h3>{item.title}</h3>
                  <span className={`timeline-status status-${item.status}`}>
                    {item.status === 'complete' && 'Complete'}
                    {item.status === 'in-progress' && 'In Progress'}
                    {item.status === 'planned' && 'Planned'}
                    {item.status === 'future' && 'Future'}
                  </span>
                </div>
                <ul className="timeline-list">
                  {item.items.map((listItem, i) => (
                    <li key={i}>{listItem}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        <div className="roadmap-note">
          <h3>Have Ideas?</h3>
          <p>
            We're actively developing Deli Coin and want to hear from you. 
            Join our Discord community to share feedback and stay updated on progress.
          </p>
          <a 
            href="https://discord.gg/ThjyCc8V" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Join Discord
          </a>
        </div>
      </div>
      
      <style jsx>{`
        .roadmap-section {
          background: white;
        }
        
        .section-title {
          text-align: center;
          margin-bottom: var(--space-2xl);
        }
        
        .section-title h2 {
          color: var(--color-red);
        }
        
        .section-title p {
          color: var(--color-muted);
        }
        
        .timeline {
          max-width: 700px;
          margin: 0 auto;
        }
        
        .timeline-item {
          display: flex;
          gap: var(--space-lg);
          margin-bottom: var(--space-xl);
          position: relative;
        }
        
        .timeline-item:not(:last-child)::after {
          content: '';
          position: absolute;
          left: 20px;
          top: 50px;
          bottom: 0;
          width: 2px;
          background: var(--color-border);
        }
        
        .timeline-marker {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--color-cream);
          border: 2px solid var(--color-border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          flex-shrink: 0;
          z-index: 1;
        }
        
        .timeline-item.complete .timeline-marker {
          background: var(--color-red);
          border-color: var(--color-red);
        }
        
        .timeline-item.in-progress .timeline-marker {
          background: var(--color-gold);
          border-color: var(--color-gold);
        }
        
        .timeline-content {
          flex: 1;
          background: var(--color-cream);
          padding: var(--space-lg);
          border-radius: var(--radius-lg);
        }
        
        .timeline-header {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-md);
          flex-wrap: wrap;
        }
        
        .timeline-phase {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-muted);
        }
        
        .timeline-header h3 {
          margin: 0;
          font-size: 1.25rem;
        }
        
        .timeline-status {
          font-size: 0.75rem;
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-full);
          font-weight: 600;
        }
        
        .status-complete {
          background: rgba(196, 30, 58, 0.1);
          color: var(--color-red);
        }
        
        .status-in-progress {
          background: rgba(212, 160, 23, 0.2);
          color: #8B6914;
        }
        
        .status-planned {
          background: rgba(0, 0, 0, 0.1);
          color: var(--color-dark);
        }
        
        .status-future {
          background: rgba(100, 100, 100, 0.1);
          color: var(--color-muted);
        }
        
        .timeline-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .timeline-list li {
          padding: var(--space-sm) 0;
          padding-left: var(--space-lg);
          position: relative;
          color: var(--color-dark);
        }
        
        .timeline-list li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: var(--color-red);
        }
        
        .roadmap-note {
          text-align: center;
          margin-top: var(--space-3xl);
          padding: var(--space-2xl);
          background: var(--color-cream);
          border-radius: var(--radius-lg);
        }
        
        .roadmap-note h3 {
          margin-bottom: var(--space-sm);
        }
        
        .roadmap-note p {
          color: var(--color-muted);
          margin-bottom: var(--space-lg);
        }
      `}</style>
    </section>
  )
}