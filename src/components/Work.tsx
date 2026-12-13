import { useState, useCallback, useRef, useEffect } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "SAP Joule Integration with SAP Ariba SLP",
    category: "Procurement AI Assistant · Genting Malaysia Berhad",
    tools: "SAP BTP, SAP Joule, SAP Ariba SLP, IAS/IPS, OIDC, SAP Build Work Zone",
    image: "/images/sap_joule_ariba.jpg",
    slug: "sap-joule-ariba-slp",
  },
  {
    title: "SAP BTP Observability Lens (BTP Lens)",
    category: "Cloud Spend & App Health Monitor · SAP BTP",
    tools: "SAP CAP (Node.js), OData V4, SAPUI5, SAP BTP UAS API, Cloud Foundry API v3",
    image: "/images/btp_lens.jpg",
    slug: "btp-lens",
  },
  {
    title: "Master Data Repository & Governance Platform",
    category: "Clean Company Data & Approvals · SAP BTP",
    tools: "SAP CAP, Node.js, CDS, SAP HANA Cloud, XSUAA, SAP Build Process Automation",
    image: "/images/mdr_governance.jpg",
    slug: "mdr",
  },
  {
    title: "CEO-Tower",
    category: "Private Financial Q&A Assistant · Local AI",
    tools: "React, TypeScript, Python, FastAPI, Llama.cpp, RAG, Zoho Books APIs, Supabase",
    image: "/images/ceo_tower.jpg",
    slug: "ceo-tower",
  },
  {
    title: "Industrial Object Detection & Quality Inspection",
    category: "Real-Time Factory Camera AI · Edge Deployment",
    tools: "YOLO, AWS SageMaker, TensorFlow Lite, OpenCV, Python, Android",
    image: "/images/industrial_detection.jpg",
    slug: "industrial-object-detection",
  },
  {
    title: "Multimodal RAG Chatbot",
    category: "Private PDF, Table & Image Q&A · Local AI",
    tools: "Ollama, Llama 2 7B, Nomic Embeddings, FAISS, LangGraph, SQLite, OCR",
    image: "/images/multimodal_rag.jpg",
    slug: "multimodal-rag",
  },
  {
    title: "Medical Knowledge RAG Chatbot",
    category: "Verified Textbook Reference AI · Healthcare",
    tools: "GPT-4, LangChain, Sentence Transformers, Pinecone, AWS, Docker",
    image: "/images/medical_chatbot.jpg",
    slug: "medical-chatbot",
  },
  {
    title: "Virtual Kiosk — Offline Learning Platform",
    category: "One-Click Zero-Internet Classroom · EdTech",
    tools: "Angular, Node.js, Express.js, pkg, Local JSON Storage",
    image: "/images/virtual_kiosk.jpg",
    slug: "virtual-kiosk",
  },
];

interface Props {
  onOpenProject: (slug: string) => void;
}

const Work = ({ onOpenProject }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
    };
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
      animTimerRef.current = setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <section className="work-section" id="work" aria-label="Projects by Ritesh Patil">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools &amp; Features</span>
                          <p>{project.tools}</p>
                        </div>
                        <button
                          className="carousel-case-study-link"
                          onClick={() => onOpenProject(project.slug)}
                          data-cursor="disable"
                          aria-label={`Read case study: ${project.title}`}
                        >
                          Read Case Study →
                        </button>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        onOpen={() => onOpenProject(project.slug)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls Footer */}
          <div className="carousel-controls">
            <button
              className="carousel-arrow"
              onClick={goToPrev}
              aria-label="Previous project"
              data-cursor="disable"
            >
              <MdArrowBack />
            </button>
            
            <div className="carousel-dots">
              {projects.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                    }`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to project ${index + 1}`}
                  data-cursor="disable"
                />
              ))}
            </div>

            <button
              className="carousel-arrow"
              onClick={goToNext}
              aria-label="Next project"
              data-cursor="disable"
            >
              <MdArrowForward />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
