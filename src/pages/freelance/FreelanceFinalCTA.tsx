import { useReveal } from "../../hooks/useReveal";
import { scrollToLenis } from "../../components/utils/lenisStore";

const FreelanceFinalCTA = () => {
  const refs = useReveal(1, 0.15);

  return (
    <section
      className="fl-final-cta"
      id="cta"
      aria-label="Final call to action"
    >
      <div className="fl-container">
        <div className="fl-final-box fl-reveal" ref={(el) => (refs.current[0] = el)}>
          <div className="fl-final-badge">LET’S GET STARTED</div>
          <h2 className="fl-final-heading">
            GOT A WORKFLOW HEADACHE, AN SAP BTP TOOL, OR A PRIVATE AI IDEA IN MIND?
          </h2>
          <p className="fl-final-sub">
            Send over a quick note—we’ll figure out the simplest reliable way to build it.
          </p>
          <div className="fl-final-ctas">
            <a
              href="#inquiry"
              className="fl-btn-primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToLenis("#inquiry", { offset: -24, duration: 1.2 });
              }}
            >
              TELL ME ABOUT IT ↗
            </a>
            <a
              href="mailto:riteshpatil702811@gmail.com"
              className="fl-btn-secondary"
            >
              SEND AN EMAIL ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreelanceFinalCTA;
