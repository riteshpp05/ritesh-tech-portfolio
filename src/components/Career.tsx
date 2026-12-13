import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h3>SAP BTP Associate</h3>
                <h4>Cloudstine</h4>
              </div>
              <span className="career-date">Present</span>
            </div>
            <p>
              Integrating SAP Joule with SAP Ariba SLP (Genting Malaysia Berhad) on SAP BTP to enable AI-powered natural language workflows across sourcing, purchasing, and supplier management. Configuring IAS/IPS, OIDC trust, SAP Build Work Zone, Ariba app registrations, Sourcing CDM API access, BTP destinations (HTTP 200), and Joule formations.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h3>AI Engineer Intern</h3>
                <h4>Abhiyanta India Solutions</h4>
              </div>
              <span className="career-date">Jun–Oct 2026</span>
            </div>
            <p>
              Architected an end-to-end Master Data Repository (MDR) &amp; Governance Platform on SAP BTP using SAP CAP (Node.js), CDS, SAP HANA Cloud, SAP Build Process Automation, and XSUAA/AppRouter. Also engineered CEO-Tower with FastAPI, local LLMs (Llama.cpp), RAG pipelines, Supabase, and Zoho Books APIs.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h3>Machine Learning Engineer</h3>
                <h4>Automation Teknix</h4>
              </div>
              <span className="career-date">2025–26</span>
            </div>
            <p>
              Constructed an end-to-end industrial object detection pipeline using YOLO on AWS SageMaker across 1,000+ labeled images, and quantized models to TensorFlow Lite for real-time offline Android inspection using OpenCV.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h3>Software Engineer (Intern)</h3>
                <h4>Jnana Prabodhini</h4>
              </div>
              <span className="career-date">2025</span>
            </div>
            <p>
              Developed offline and online Virtual Kiosk applications using AngularJS with JSON-based smart content routing, packaged .exe deployment, YouTube fallback integration, and responsive cross-platform UIs.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h3>Education &amp; Certifications</h3>
                <h4>MIT-WPU · SAP · Oracle</h4>
              </div>
              <span className="career-date">2020–26</span>
            </div>
            <p>
              PG Diploma in AI &amp; ML from MIT World Peace University (2024–2025); B.Sc Computer Science from Abasaheb Garware College (2020–2023). Certified SAP Joule Studio Developer (SAP Joule, SAP BTP, SAP AI Core) &amp; Oracle Cloud Infrastructure 2025 Certified Generative AI Professional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
