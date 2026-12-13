import { useReveal } from "../../hooks/useReveal";

const STEPS = [
  {
    number: "01",
    title: "Understand the Goal",
    description: "We sit down and map out what actually slows your team down, what data privacy rules apply, and what success looks like in plain terms.",
  },
  {
    number: "02",
    title: "Sketch the Blueprint",
    description: "Before writing code, I lay out how the tables, screens, and APIs connect in a clear diagram along with weekly milestones.",
  },
  {
    number: "03",
    title: "Build & Test",
    description: "Build the backend, UI, and checks carefully—testing with real sample data so edge cases don’t surprise you later.",
  },
  {
    number: "04",
    title: "Launch on Your Server",
    description: "Deploy onto your AWS, SAP BTP, or private machine with plain documentation and 100% ownership of the source code.",
  },
  {
    number: "05",
    title: "Tune & Improve",
    description: "Watch real usage after launch, speed up slow queries, and adjust features once your team uses it every day.",
  },
];

const FreelanceProcess = () => {
  const refs = useReveal(8, 0.12);

  return (
    <>
      <div className="fl-reveal" ref={(el) => (refs.current[7] = el)}>
        <span className="fl-section-label">How a Project Runs</span>
        <h2 className="fl-section-heading">FROM FIRST CALL TO WORKING TOOL.</h2>
        <p className="fl-section-sub">
          Simple, predictable steps—you always know what is being built this week and what comes next.
        </p>
      </div>

      <div className="fl-process-grid" role="list">
        {STEPS.map((step, i) => (
          <div
            key={step.number}
            className="fl-process-step fl-reveal"
            ref={(el) => (refs.current[i] = el)}
            style={{ transitionDelay: `${i * 90}ms` }}
            role="listitem"
          >
            <div
              className="fl-process-node"
              aria-label={`Step ${step.number}`}
            >
              {step.number}
            </div>
            <div className="fl-process-card">
              <h3 className="fl-process-title">{step.title}</h3>
              <p className="fl-process-desc">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default FreelanceProcess;
