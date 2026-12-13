import { scrollToLenis } from "../../components/utils/lenisStore";

const FreelanceHero = () => {
  return (
    <section className="fl-hero" aria-label="Introduction & Overview">
      <div className="fl-container">
        <div className="fl-hero-grid">
          {/* Left Column: Direct Human Headline & Value Proposition */}
          <div className="fl-hero-content">
            <div className="fl-hero-eyebrow" aria-label="Current status">
              <span className="fl-hero-eyebrow-dot" aria-hidden="true" />
              <span className="fl-hero-eyebrow-text">OPEN FOR SELECT CLIENT PROJECTS · 2026</span>
            </div>

            <h1 className="fl-hero-h1">
              CUSTOM AI &amp; SOFTWARE THAT YOUR TEAM CAN{" "}
              <span className="fl-hero-marker">RELY ON.</span>
            </h1>

            <p className="fl-hero-sub">
              Hi, I’m Ritesh—an SAP BTP &amp; AI/ML engineer based in Pune. I build
              document Q&amp;A tools, private on-premise AI assistants, SAP BTP monitoring apps,
              and clean web dashboards—working directly with founders and business teams from
              day-one sketch to live launch.
            </p>

            <div className="fl-hero-highlights">
              <div className="fl-highlight-item">
                <span className="fl-highlight-check" aria-hidden="true">✓</span>
                <div>
                  <strong>You talk straight to the builder:</strong> No middlemen, account reps, or agency handoffs.
                </div>
              </div>
              <div className="fl-highlight-item">
                <span className="fl-highlight-check" aria-hidden="true">✓</span>
                <div>
                  <strong>Your company data stays yours:</strong> Self-hosted local AI options keep accounts and documents off third-party clouds.
                </div>
              </div>
              <div className="fl-highlight-item">
                <span className="fl-highlight-check" aria-hidden="true">✓</span>
                <div>
                  <strong>Clean code &amp; clear docs:</strong> Tested deployments with full source ownership handed over at launch.
                </div>
              </div>
            </div>

            <div className="fl-hero-ctas">
              <a
                href="#inquiry"
                className="fl-btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToLenis("#inquiry", { offset: -24, duration: 1.2 });
                }}
              >
                TELL ME ABOUT YOUR PROJECT ↗
              </a>
              <a
                href="#case-studies"
                className="fl-btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToLenis("#case-studies", { offset: -24, duration: 1.2 });
                }}
              >
                READ REAL CASE STUDIES ↓
              </a>
            </div>
          </div>

          {/* Right Column: Engineer Snapshot Card */}
          <div className="fl-hero-terminal-wrapper" aria-label="Technical Overview">
            <div className="fl-hero-terminal">
              <div className="fl-terminal-header">
                <div className="fl-terminal-dots">
                  <span className="fl-dot-black" />
                  <span className="fl-dot-black" />
                  <span className="fl-dot-black" />
                </div>
                <span className="fl-terminal-title">what-i-build / summary</span>
                <span className="fl-terminal-badge">OPEN · 2026</span>
              </div>

              <div className="fl-terminal-body">
                <div className="fl-term-section">
                  <p className="fl-term-muted"># WHAT I HELP TEAMS BUILD</p>
                  <div className="fl-term-row">
                    <span className="fl-term-tag rag">DOC SEARCH</span>
                    <span className="fl-term-desc">Search company PDFs &amp; manuals with real page citations</span>
                  </div>
                  <div className="fl-term-row">
                    <span className="fl-term-tag llm">PRIVATE AI</span>
                    <span className="fl-term-desc">Local Llama/Ollama assistants that keep files inside your network</span>
                  </div>
                  <div className="fl-term-row">
                    <span className="fl-term-tag auto">SAP &amp; APIS</span>
                    <span className="fl-term-desc">SAP BTP dashboards, approvals, Joule/Ariba &amp; Zoho links</span>
                  </div>
                  <div className="fl-term-row">
                    <span className="fl-term-tag stack">WEB APPS</span>
                    <span className="fl-term-desc">Fast React dashboards, Python/FastAPI APIs &amp; Docker hosting</span>
                  </div>
                </div>

                <div className="fl-term-divider" />

                <div className="fl-term-section">
                  <p className="fl-term-muted"># HOW WE WORK</p>
                  <div className="fl-term-stats">
                    <div className="fl-term-stat">
                      <span className="fl-stat-label">CAPACITY</span>
                      <span className="fl-stat-val">1–2 PROJECTS</span>
                    </div>
                    <div className="fl-term-stat">
                      <span className="fl-stat-label">FIRST DEMO</span>
                      <span className="fl-stat-val">2–4 WEEKS</span>
                    </div>
                    <div className="fl-term-stat">
                      <span className="fl-stat-label">BASED IN</span>
                      <span className="fl-stat-val">PUNE (REMOTE)</span>
                    </div>
                  </div>
                </div>

                <div className="fl-term-footer">
                  <span className="fl-term-command">Typically reply to inquiries within 24 hours.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreelanceHero;
