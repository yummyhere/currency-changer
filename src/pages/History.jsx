import { useHistory } from "../hooks/useHistory";
import "./History.css";

export default function History() {
  const { history, clearHistory } = useHistory();

  return (
    <div className="history-page">
      {/* Page Header */}
      <section className="page-hero section">
        <div className="container">
          <div className="badge">✦ Conversion Log</div>
          <h1 className="section-title fade-up">
            Your Conversion <span>History</span>
          </h1>
          <p className="section-sub fade-up delay-1">
            Every conversion you make is saved locally. Track your recent lookups and re-run any conversion instantly.
          </p>
        </div>
      </section>

      {/* History Content */}
      <section className="section">
        <div className="container">
          {history.length === 0 ? (
            <div className="empty-state fade-up">
              <div className="empty-icon">📭</div>
              <h3>No History Yet</h3>
              <p>Run a conversion on the Converter page and it'll show up here.</p>
              <a href="/" className="btn btn-primary" style={{ marginTop: "20px" }}>
                Go Convert →
              </a>
            </div>
          ) : (
            <>
              <div className="history-header">
                <span className="history-count">{history.length} conversions</span>
                <button className="btn btn-outline btn-sm" onClick={clearHistory}>
                  🗑 Clear All
                </button>
              </div>

              <div className="history-list">
                {history.map((rec, i) => (
                  <div key={rec.id} className="history-row card fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                    <div className="history-index">#{history.length - i}</div>
                    <div className="history-main">
                      <div className="history-pair">
                        <span className="h-from">{rec.from}</span>
                        <span className="h-arrow">→</span>
                        <span className="h-to">{rec.to}</span>
                      </div>
                      <div className="history-date">{rec.date}</div>
                    </div>
                    <div className="history-amounts">
                      <div className="h-input">{rec.amount} <span>{rec.from}</span></div>
                      <div className="h-result">{rec.result} <span>{rec.to}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}