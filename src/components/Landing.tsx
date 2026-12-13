import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <section className="landing-section" id="landingDiv" aria-label="Introduction">
        <div className="landing-container">
          <div className="landing-intro">
            <span className="landing-greeting">Hello! I'm</span>
            <h1>
              RITESH
              <br />
              <span>PATIL</span>
            </h1>
          </div>
          <div className="landing-info">
            <h2 className="landing-role-prefix">SAP BTP &amp; AI/ML</h2>
            <h3 className="landing-info-h2">
              <div className="landing-h2-1">Generative AI</div>
              <div className="landing-h2-2">Cloud &amp; BTP</div>
            </h3>
            <h3 className="landing-role-accent">
              <div className="landing-h2-info">Engineer</div>
              <div className="landing-h2-info-1">Developer</div>
            </h3>
          </div>
        </div>
        {children}
      </section>
    </>
  );
};

export default Landing;
