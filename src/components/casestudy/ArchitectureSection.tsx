import type { ArchitectureFlow, ERArchitecture } from '../../types/projectTypes';

interface Props {
  flows: ArchitectureFlow[];
  erArchitecture?: ERArchitecture;
}

const KIND_CLASS: Record<string, string> = {
  User: 'user',
  Frontend: 'frontend',
  Service: 'service',
  Database: 'database',
  External: 'external',
  'AI Model': 'ai',
};

const ArchitectureSection = ({ flows, erArchitecture }: Props) => {
  return (
    <div className="case-study-architecture">
      {erArchitecture && (
        <div className="cs-er-wrapper" aria-label="Entity Relationship and Architecture Diagram">
          <div className="cs-er-summary-box">
            <span className="cs-er-summary-badge">IN PLAIN ENGLISH</span>
            <p className="cs-er-summary-text">{erArchitecture.plainEnglishSummary}</p>
          </div>

          <div className="cs-er-block-label">SYSTEM ENTITIES &amp; WHAT LIVES INSIDE EACH PART</div>
          <div className="cs-er-grid">
            {erArchitecture.entities.map((entity) => (
              <div key={entity.id} className="cs-er-entity-card">
                <div className="cs-er-entity-header">
                  <span className="cs-er-entity-name">{entity.name}</span>
                  <span className={`cs-er-kind-badge ${KIND_CLASS[entity.kind] || 'service'}`}>
                    {entity.kind}
                  </span>
                </div>
                <p className="cs-er-entity-summary">{entity.summary}</p>
                <ul className="cs-er-fields">
                  {entity.occupiedBy.map((item, idx) => (
                    <li key={idx} className="cs-er-field-row">
                      <span className="cs-er-field-dot" aria-hidden="true">◆</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="cs-er-block-label">HOW THEY CONNECT (RELATIONSHIPS &amp; DATA FLOW)</div>
          <div className="cs-er-relations">
            {erArchitecture.relations.map((rel, idx) => (
              <div key={idx} className="cs-er-relation-row">
                <span className="cs-er-rel-node">{rel.from}</span>
                <span className="cs-er-rel-connector">
                  <span className="cs-er-rel-card">{rel.cardinality}</span>
                  <span className="cs-er-rel-action">{rel.action}</span>
                  <span className="cs-er-rel-arrow" aria-hidden="true">→</span>
                </span>
                <span className="cs-er-rel-node target">{rel.to}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {flows.map((flow, i) => (
        <div key={i} className="case-study-arch-flow">
          <div className="case-study-arch-flow-title">{flow.title}</div>
          <div className="case-study-arch-nodes">
            {flow.nodes.map((node, j) => (
              <div key={j} className="case-study-arch-pair">
                <div className="case-study-arch-node" title={node.description}>
                  {node.label}
                </div>
                {j < flow.nodes.length - 1 && (
                  <span className="case-study-arch-arrow" aria-hidden="true">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ArchitectureSection;
