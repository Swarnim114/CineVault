import './SetupBanner.css'

export default function SetupBanner() {
  return (
    <div className="setup-banner">
      <div className="setup-banner__card">
        <div className="setup-banner__logo">
          <span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
          </span>
          Stream<span style={{ color: 'var(--accent)' }}>Vault</span>
        </div>

        <div className="setup-banner__icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="11" width="18" height="11" rx="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>
        <h1 className="setup-banner__title">One quick step</h1>
        <p className="setup-banner__desc">
          StreamVault needs a free TMDB API key to fetch movie metadata and posters.
          The video player works without it, but you won't see any content.
        </p>

        <div className="setup-banner__steps">
          <div className="setup-banner__step">
            <span className="setup-banner__step-num">1</span>
            <div>
              <strong>Get a free API key</strong>
              <p>Sign up at <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noreferrer">themoviedb.org/settings/api</a></p>
            </div>
          </div>
          <div className="setup-banner__step">
            <span className="setup-banner__step-num">2</span>
            <div>
              <strong>Open <code>.env</code> in your project root</strong>
              <p>Add your key to the file</p>
            </div>
          </div>
          <div className="setup-banner__step">
            <span className="setup-banner__step-num">3</span>
            <div>
              <strong>Restart the dev server</strong>
              <p>Run <code>npm run dev</code> again</p>
            </div>
          </div>
        </div>

        <div className="setup-banner__code">
          <span className="setup-banner__code-label">.env</span>
          <pre>VITE_TMDB_KEY=<span style={{ color: 'var(--accent)' }}>your_api_key_here</span></pre>
        </div>

        <a
          href="https://www.themoviedb.org/settings/api"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary setup-banner__cta"
        >
          Get Free API Key
        </a>
      </div>
    </div>
  )
}
