import { useReveal } from "../../hooks/useReveal";

const WHY_ITEMS = [
  { index: "01", icon: "◈", title: "Built to Hold Up", description: "Careful error checks and clean structure so things keep working months later—not fragile quick scripts." },
  { index: "02", icon: "⬡", title: "Problem First, Tools Second", description: "If a simple database rule works better than an AI model, I’ll tell you upfront and save you money." },
  { index: "03", icon: "▲", title: "Honest Safety Boundaries", description: "Strict privacy limits, login checks, and refusal rules so tools don’t leak data or guess answers." },
  { index: "04", icon: "◫", title: "One Person Owns It", description: "From database tables and backend APIs to the frontend screens and cloud deployment—nothing gets lost between teams." },
  { index: "05", icon: "⌥", title: "Private AI Experience", description: "Real hands-on work with local Llama/Ollama setups, citation-backed search, and SAP BTP integrations." },
  { index: "06", icon: "⌘", title: "No Agency Markup", description: "You talk straight to the person writing the code, with quick feedback cycles and clear weekly progress." },
  { index: "07", icon: "◷", title: "Plain-English Docs", description: "You walk away with code and guides your own staff can understand, maintain, and extend comfortably." },
];

const FreelanceWhyMe = () => {
  const refs = useReveal(10, 0.08);

  return (
    <>
      <div className="fl-reveal" ref={(el) => (refs.current[9] = el)}>
        <span className="fl-section-label">Working Style</span>
        <h2 className="fl-section-heading">PRACTICAL HELP WITHOUT THE FLUFF.</h2>
        <p className="fl-section-sub">
          I’m not an agency selling pre-made pitch decks. I take time to learn your workflow and write software that cleanly removes the bottleneck.
        </p>
      </div>

      <div className="fl-why-grid" role="list">
        {WHY_ITEMS.map((item, i) => (
          <div
            key={item.title}
            className="fl-why-item fl-reveal"
            ref={(el) => (refs.current[i] = el)}
            style={{ transitionDelay: `${i * 50}ms` }}
            role="listitem"
          >
            <div className="fl-why-top">
              <span className="fl-why-index">#{item.index}</span>
              <span className="fl-why-icon" aria-hidden="true">{item.icon}</span>
            </div>
            <h3 className="fl-why-title">{item.title}</h3>
            <p className="fl-why-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default FreelanceWhyMe;
