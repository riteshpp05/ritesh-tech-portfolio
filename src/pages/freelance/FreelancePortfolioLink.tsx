import { useReveal } from "../../hooks/useReveal";
import { useNavigate } from "react-router-dom";

const FreelancePortfolioLink = () => {
  const refs = useReveal(1, 0.15);
  const navigate = useNavigate();

  return (
    <section
      className="fl-portfolio-section"
      id="portfolio-link"
      aria-label="Link to full 3D portfolio"
    >
      <div className="fl-container">
        <div className="fl-portfolio-box fl-reveal" ref={(el) => (refs.current[0] = el)}>
          <div className="fl-portfolio-tag-pill">MAIN PORTFOLIO</div>
          <h2 className="fl-portfolio-heading">WANT TO SEE MY FULL BACKGROUND &amp; WORK HISTORY?</h2>
          <p className="fl-portfolio-sub">
            Visit the main site to check out my experience at Cloudstine and earlier teams,
            full technical stack, and the interactive 3D showcase.
          </p>
          <button
            className="fl-btn-primary"
            onClick={() => navigate("/")}
            aria-label="Open Ritesh Patil main portfolio"
          >
            BACK TO MAIN PORTFOLIO →
          </button>
        </div>
      </div>
    </section>
  );
};

export default FreelancePortfolioLink;
