import { useState } from 'react'
import './App.css'

const CONTRACT_ADDRESS = '' // Isi nanti dengan CA token

function App() {
  const [copied, setCopied] = useState(false)

  const copyAddress = () => {
    if (!CONTRACT_ADDRESS) return
    navigator.clipboard?.writeText(CONTRACT_ADDRESS)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="layout">
      <header className="navbar">
        <div className="navbar-left">
          <div className="logo-block">
            <img src="/logo.png?v=2" alt="MILTIC" className="logo-icon logo-img" />
            <span className="logo-text">MILTIC</span>
          </div>

          <div className="nav-links-row">
            <a href="https://x.com/miltagentic" className="nav-link" target="_blank" rel="noopener noreferrer">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              @miltagentic
              <svg className="ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
            <a href="https://x.com/i/communities/2025253334391947417" className="nav-link" target="_blank" rel="noopener noreferrer">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              X Community
              <svg className="ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          </div>
        </div>

        <div className="navbar-right">
          <div className="contract-block">
            <span className="section-label">CONTRACT</span>
            <div
              className={`contract-value ${CONTRACT_ADDRESS ? 'contract-value-copy' : ''}`}
              onClick={CONTRACT_ADDRESS ? copyAddress : undefined}
              role={CONTRACT_ADDRESS ? 'button' : undefined}
              title={CONTRACT_ADDRESS ? 'Klik untuk copy' : undefined}
            >
              <span className="contract-label-inline">Address</span>
              <span className="contract-address-text">{CONTRACT_ADDRESS || '—'}</span>
              {CONTRACT_ADDRESS && (
                <>
                  <button type="button" className="copy-btn" onClick={(e) => { e.stopPropagation(); copyAddress(); }} title="Copy">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                    {copied && <span className="copied-tooltip">Copied!</span>}
                  </button>
                  <span className="copy-hint">{copied ? 'Copied!' : 'Copy'}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <h1>Welcome to MILTIC!</h1>
          <p className="hero-subtitle">
            Create and manage your very own OpenClaw BOT using MILTIC Service for deployment. Easiest way to do it.
          </p>
        </section>
        <div className="illustration">
          <img src="/banner.jpg" alt="Banner" className="banner-img" />
        </div>
      </main>
    </div>
  )
}

export default App
