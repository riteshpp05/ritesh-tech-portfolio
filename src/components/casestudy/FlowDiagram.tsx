import type { FlowStep } from '../../types/projectTypes';

interface Props {
  steps: FlowStep[];
}

const FlowDiagram = ({ steps }: Props) => {
  return (
    <div className="case-study-flow">
      {steps.map((step, i) => (
        <div key={i} className="case-study-flow-pair">
          <div className="case-study-flow-step">
            <span className="case-study-flow-num">{String(i + 1).padStart(2, '0')}</span>
            <div className="case-study-flow-body">
              <strong className="case-study-flow-title">{step.label}</strong>
              {step.description && (
                <p className="case-study-flow-desc">{step.description}</p>
              )}
            </div>
          </div>
          {i < steps.length - 1 && (
            <span className="case-study-flow-arrow" aria-hidden="true">→</span>
          )}
        </div>
      ))}
    </div>
  );
};

export default FlowDiagram;
