import { useReveal } from "../../hooks/useReveal";

interface Service {
  index: string;
  icon: string;
  title: string;
  badge: string;
  description: string;
  examples: string[];
}

const SERVICES: Service[] = [
  {
    index: "01",
    icon: "⬡",
    title: "Private AI & Document Search",
    badge: "Q&A + LOCAL AI",
    description:
      "AI assistants that search your own manuals, reports, or accounts and point back to exact pages—with local hosting options so private company data never goes online.",
    examples: ["Company Doc Q&A", "Private Local AI (Llama)", "PDF & Table Search", "Source Citations", "Safe Refusal Rules"],
  },
  {
    index: "02",
    icon: "⟳",
    title: "Cutting Manual Busywork",
    badge: "AUTOMATION",
    description:
      "Replace messy spreadsheets and copy-paste routines with automated checks, multi-step manager approvals, and scheduled syncs between the tools your team already uses.",
    examples: ["Excel Bulk Checks", "Approval Flows", "Scheduled Syncs", "Webhook Triggers", "Duplicate Cleanup"],
  },
  {
    index: "03",
    icon: "◫",
    title: "Web Apps & Team Portals",
    badge: "FULL-STACK WEB",
    description:
      "Fast, plain-spoken dashboards and internal portals built with React, TypeScript, and Python/Node—designed so non-technical staff can use them on day one.",
    examples: ["Founder Dashboards", "Internal Ops Portals", "Early Product MVPs", "Client Portals", "FastAPI / Node Backends"],
  },
  {
    index: "04",
    icon: "◈",
    title: "Spend & Operations Clarity",
    badge: "REPORTING & FINOPS",
    description:
      "Pull scattered billing, cloud usage, and accounting numbers into one honest view—turning cryptic logs or raw IDs into plain tables, alerts, and CSV exports.",
    examples: ["App Cost Breakdown", "Usage Charts", "CSV Exports", "Anomaly Alerts", "Clean Data Tables"],
  },
  {
    index: "05",
    icon: "⌥",
    title: "SAP BTP & Third-Party Links",
    badge: "SYSTEMS BRIDGE",
    description:
      "Connect SAP BTP, SAP Joule, Ariba, Zoho Books, or custom APIs smoothly—including single sign-on setup, destination debugging, and permission checks.",
    examples: ["SAP BTP & CAP", "SAP Joule & Ariba", "Zoho Books APIs", "Cloud Foundry APIs", "IAS / OIDC Login"],
  },
];

const FreelanceServices = () => {
  const refs = useReveal(8, 0.1);

  return (
    <>
      <div className="fl-reveal" ref={(el) => (refs.current[6] = el)}>
        <span className="fl-section-label">How I Can Help</span>
        <h2 className="fl-section-heading">WHAT WE CAN BUILD TOGETHER.</h2>
        <p className="fl-section-sub">
          Practical software built around how your team actually works—no extra buzzwords,
          no bloated features you didn’t ask for.
        </p>
      </div>

      <div className="fl-services-grid" role="list">
        {SERVICES.map((service, i) => (
          <div
            key={service.title}
            className="fl-service-card fl-reveal"
            ref={(el) => (refs.current[i] = el)}
            style={{ transitionDelay: `${i * 60}ms` }}
            role="listitem"
          >
            {/* Sleek Minimalist Topbar */}
            <div className="fl-service-topbar">
              <span className="fl-service-index">#{service.index}</span>
              <span className="fl-service-badge-pill">{service.badge}</span>
            </div>

            <div className="fl-service-content">
              <div className="fl-service-header-row">
                <div className="fl-service-icon" aria-hidden="true">{service.icon}</div>
                <h3 className="fl-service-title">{service.title}</h3>
              </div>
              <p className="fl-service-desc">{service.description}</p>
              <div className="fl-service-examples">
                {service.examples.map((ex) => (
                  <span key={ex} className="fl-service-tag">{ex}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default FreelanceServices;
