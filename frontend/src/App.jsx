import { useState, useEffect } from 'react'
import './App.css'

// Escalation badge style
function EscalationBadge({ level }) {
  if (!level) return null
  const isExec = level.includes('Executive')
  const isHigh = level.includes('High Priority')
  const color = isExec
    ? { bg: '#fee2e2', border: '#f87171', text: '#991b1b' }
    : isHigh
      ? { bg: '#fef3c7', border: '#fbbf24', text: '#92400e' }
      : { bg: '#dcfce7', border: '#34d399', text: '#065f46' }
  const icon = isExec ? '🚨' : isHigh ? '⚠️' : '✅'
  return (
    <div className="escalation-badge" style={{
      background: color.bg, border: `1px solid ${color.border}`, color: color.text
    }}>
      {icon} {level}
    </div>
  )
}

function UrgencyBar({ score }) {
  const num = parseInt(score, 10)
  if (isNaN(num)) return null
  const color = num >= 8 ? '#f87171' : num >= 5 ? '#fbbf24' : '#34d399'
  return (
    <div className="urgency-bar-wrap">
      <div className="urgency-bar-bg">
        <div
          className="urgency-bar-fill"
          style={{ width: `${(num / 10) * 100}%`, background: color }}
        />
      </div>
      <span className="urgency-score" style={{ color }}>{num}/10</span>
    </div>
  )
}

function DetailCard({ label, value, accent }) {
  if (!value) return null
  return (
    <div className="detail-card" style={{ borderLeftColor: accent || '#e2e8f0' }}>
      <span className="detail-label">{label}</span>
      <span className="detail-value">{value}</span>
    </div>
  )
}

function App() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [stats, setStats] = useState({ high_risk: 0, low_risk: 0 })

  const fetchStats = async () => {
    try {
      const res = await fetch('http://localhost:8000/analytics')
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (err) {
      console.error('Failed to fetch analytics', err)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [])

  const handleAnalyze = async () => {
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      })

      if (!response.ok) {
        throw new Error('Backend unreachable. Make sure FastAPI + Ollama are running.')
      }

      const data = await response.json()
      setResult(data)
      fetchStats() // Refresh stats after analysis
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const getPriorityClass = (priority) => {
    if (!priority) return ''
    const p = priority.toLowerCase()
    if (p.includes('high') || p.includes('critical')) return 'valid-high'
    if (p.includes('medium')) return 'valid-medium'
    return 'valid-low'
  }

  // LLM Analysis is now a JSON object with snake_case keys
  const llm = (result && typeof result['LLM Analysis'] === 'object' && result['LLM Analysis'])
    ? result['LLM Analysis']
    : {}
  const urgencyNum = llm.urgency_score ?? null

  return (
    <div className="app-wrapper">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      <div className="container">
        <header className="header">
          <div className="header-badge">🏦 Financial Services</div>
          <h1>Support Agent</h1>
          <p>AI-Powered Triage &amp; Resolution Engine</p>
        </header>

        <div className="dashboard-layout">
          {/* Sidebar Analytics */}
          <aside className="analytics-sidebar">
            <h3>📊 Risk Analytics</h3>
            <div className="stat-grid">
              <div className="stat-card">
                <div className="stat-info">
                  <span className="stat-label">High Risk Cases</span>
                  <span className="stat-value">{stats.high_risk}</span>
                </div>
                <div className="stat-icon" style={{ color: '#ef4444' }}>🚩</div>
              </div>
              <div className="stat-card">
                <div className="stat-info">
                  <span className="stat-label">Low Risk Cases</span>
                  <span className="stat-value">{stats.low_risk}</span>
                </div>
                <div className="stat-icon" style={{ color: '#10b981' }}>🛡️</div>
              </div>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '1.5rem', lineHeight: '1.4' }}>
              Real-time BI patterns calculated from persistent ticket repository.
            </p>
          </aside>

          {/* Main Triage Section */}
          <main className="glass-panel">
            <div className="input-section">
              <div className="input-header">
                <span className="input-label">Describe the Customer Issue</span>
              </div>

              <textarea
                id="issue-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. My account seems to be locked and I can't log in due to 2FA issues..."
              />

              <button
                className="analyze-btn"
                onClick={handleAnalyze}
                disabled={loading || !query.trim()}
              >
                {loading ? (
                  <>
                    <div className="spinner" />
                    Analyzing Issue...
                  </>
                ) : (
                  <>✨ Analyze Issue</>
                )}
              </button>
            </div>

            {error && <div className="error-message">⚠️ {error}</div>}

            {result && (
              <div className="result-section">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h2 style={{ margin: 0 }}>📋 Triage Results</h2>
                  <button
                    className="analyze-btn"
                    style={{
                      marginTop: 0,
                      background: '#f1f5f9',
                      color: '#475569',
                      boxShadow: 'none',
                      border: '1px solid #e2e8f0',
                      padding: '0.6rem 1.2rem',
                      fontSize: '0.9rem'
                    }}
                    onClick={() => {
                      setQuery('')
                      setResult(null)
                      setError(null)
                    }}
                  >
                    🔄 New Analysis
                  </button>
                </div>
                <EscalationBadge level={result.Escalation} />

                <div className="result-tags">
                  <div className="tag-card" style={{ borderTopColor: '#3b82f6' }}>
                    <span className="label">Category</span>
                    <span className="value">{result.Category}</span>
                  </div>

                  <div className="tag-card" style={{ borderTopColor: '#ec4899' }}>
                    <span className="label">Priority</span>
                    <span className={`value ${getPriorityClass(result.Priority)}`}>
                      {result.Priority.toUpperCase()}
                    </span>
                  </div>

                  <div className="tag-card" style={{ borderTopColor: '#8b5cf6' }}>
                    <span className="label">Routing Queue</span>
                    <span className="value">{result['Routing Team']}</span>
                  </div>

                  {urgencyNum != null && (
                    <div className="tag-card" style={{ borderTopColor: '#f59e0b' }}>
                      <span className="label">Urgency Score</span>
                      <UrgencyBar score={urgencyNum} />
                    </div>
                  )}
                </div>

                {Object.keys(llm).length > 0 && !llm.error ? (
                  <div className="llm-insights">
                    <div className="insights-header">
                      <h3>AI Strategic Insights</h3>
                    </div>
                    <div className="detail-grid">
                      <DetailCard label="Customer Summary" value={llm.customer_summary} accent="#3b82f6" />
                      <DetailCard label="Risk Level" value={llm.risk_level} accent="#ec4899" />
                      <DetailCard label="Financial / Security Impact" value={llm.financial_security_impact} accent="#ef4444" />
                      <DetailCard label="Risk Mitigation" value={llm.risk_mitigation_measures} accent="#10b981" />
                      <DetailCard label="Suggested Actions" value={llm.suggested_support_actions} accent="#8b5cf6" />
                    </div>
                  </div>
                ) : llm.raw ? (
                  <div className="llm-insights">
                    <div className="insights-header"><h3>AI Strategic Insights</h3></div>
                    <div className="insights-content" style={{ color: '#1e293b' }}>{llm.raw}</div>
                  </div>
                ) : null}
              </div>
            )}
          </main>
        </div>

        <footer className="footer">
          <span>Powered by <strong>Gemma 2B</strong> via Ollama · FastAPI · React Light Mode</span>
        </footer>
      </div>
    </div>
  )
}

export default App
