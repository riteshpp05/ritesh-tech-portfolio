import type { FlowStep } from '../../types/projectTypes';

interface Props {
  steps: FlowStep[];
}

const FlowDiagram = ({ steps }: Props) => {
  return (
    <div className="case-study-flow">
      {steps.map((step, i) => (
        <div key={i} className="case-study-flow-pair">
          <div className="case-study-flow-step" title={step.description}>
            {step.label}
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
