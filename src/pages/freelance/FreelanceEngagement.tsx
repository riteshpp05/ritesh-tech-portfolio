import { useReveal } from "../../hooks/useReveal";
import { scrollToLenis } from "../../components/utils/lenisStore";

const MODELS = [
  {
    title: "Fixed Project Build",
    badge: "CLEAR MILESTONES",
    description: "Best when you know what tool or automation you need—we lock down the scope, timeline, and deliverables upfront.",
    note: "✓ Clear milestone check-ins · Fixed scope · Predictable timeline",
  },
  {
    title: "Fast MVP Launch",
    badge: "2–4 WEEKS",
    description: "Best for founders wanting a working version of their AI assistant, internal portal, or web app live in users’ hands fast.",
    note: "✓ Core features first · Weekly live demos · Full code ownership",
  },
  {
    title: "Architecture & Feasibility Check",
    badge: "SECOND OPINION",
    description: "Before investing months in building, let’s review your data, privacy limits, SAP BTP setup, or local AI hardware needs.",
    note: "✓ Clear diagram & plan · Cost realism check · Honest feedback",
  },
  {
    title: "Ongoing Engineering Help",
    badge: "MONTHLY SUPPORT",
    description: "Continuous improvements, new integrations, and reliable maintenance for teams already running tools in production.",
    note: "✓ Dedicated weekly hours · Fast bug fixes · Steady progress",
  },
];

const FreelanceEngagement = () => {
  const refs = useReveal(8, 0.08);

  return (
    <>
      <div className="fl-reveal" ref={(el) => (refs.current[6] = el)}>
        <span className="fl-section-label">Ways to Work Together</span>
        <h2 className="fl-section-heading">PICK THE SETUP THAT FITS YOUR TEAM.</h2>
        <p className="fl-section-sub">
          Every project starts with a quick, no-pressure chat to see if we’re a good fit and agree on scope.
        </p>
      </div>

      <div className="fl-engagement-grid" role="list">
        {MODELS.map((model, i) => (
          <div
            key={model.title}
            className="fl-engagement-card fl-reveal"
            ref={(el) => (refs.current[i] = el)}
            style={{ transitionDelay: `${i * 70}ms` }}
            role="listitem"
          >
            <div className="fl-engagement-top">
              <span className="fl-engagement-badge">{model.badge}</span>
            </div>
            <div className="fl-engagement-body">
              <h3 className="fl-engagement-title">{model.title}</h3>
              <p className="fl-engagement-desc">{model.description}</p>
              <div className="fl-engagement-note-box">
                <p className="fl-engagement-note">{model.note}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="fl-engagement-pricing fl-reveal" ref={(el) => (refs.current[7] = el)}>
        <div className="fl-pricing-text-block">
          <span className="fl-pricing-tag">SIMPLE PRICING</span>
          <p className="fl-engagement-pricing-text">
            Pricing depends on how big the build is and how quickly you need it—no hidden add-ons,
            no surprises midway through the project.
          </p>
        </div>
        <a
          href="#inquiry"
          className="fl-btn-primary"
          onClick={(e) => {
            e.preventDefault();
            scrollToLenis("#inquiry", { offset: -24, duration: 1.2 });
          }}
          style={{ flexShrink: 0 }}
        >
          TALK THROUGH YOUR IDEA ↗
        </a>
      </div>
    </>
  );
};

export default FreelanceEngagement;
