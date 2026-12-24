import { origin } from "../seo";
import "./styles/About.css";

const About = () => {
  return (
    <section
      className="about-section"
      id="about"
      aria-label="About Ritesh Patil"
      itemScope
      itemType="https://schema.org/Person"
    >
      <meta itemProp="name" content="Ritesh Patil" />
      <meta itemProp="jobTitle" content="SAP BTP Associate & AI/ML Engineer" />
      <meta itemProp="worksFor" content="Cloudstine" />
      <meta itemProp="url" content={origin + "/"} />
      <div className="about-me">
        <h2 className="title">About Me</h2>
        <p className="para" itemProp="description">
          I'm an <strong>SAP BTP Associate &amp; AI/ML Engineer</strong> based in{" "}
          <span itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
            <span itemProp="addressLocality">Pune</span>,{" "}
            <span itemProp="addressRegion">Maharashtra</span>,{" "}
            <span itemProp="addressCountry">India</span>
          </span>
          , currently working at{" "}
          <strong itemProp="worksFor">Cloudstine</strong>.
          I integrate <strong>SAP Joule</strong> with <strong>SAP Ariba SLP</strong> on{" "}
          <strong>SAP BTP</strong> — configuring IAS/IPS, OIDC trust, SAP Build Work Zone,
          BTP destinations, and Sourcing CDM APIs — building on prior enterprise{" "}
          <strong>SAP CAP (Node.js)</strong> &amp; <strong>SAP HANA Cloud</strong> engineering
          at Abhiyanta India Solutions. Alongside SAP enterprise AI, I build production{" "}
          <strong>RAG Systems, Agentic AI pipelines, and Computer Vision</strong> deployments
          on AWS &amp; Docker, backed by{" "}
          <strong>SAP Certified – Joule Studio Developer</strong> and{" "}
          <strong>OCI 2025 Generative AI Professional</strong> certifications.
        </p>
      </div>
    </section>
  );
};

export default About;
