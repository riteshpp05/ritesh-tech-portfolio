import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/loadingContext";
import { initialFX } from "./utils/initialFX";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (percent >= 100) {
      let t2: ReturnType<typeof setTimeout> | undefined;
      const t1 = setTimeout(() => {
        setLoaded(true);
        t2 = setTimeout(() => setIsLoaded(true), 500);
      }, 300);
      return () => {
        clearTimeout(t1);
        if (t2) clearTimeout(t2);
      };
    }
  }, [percent]);

  useEffect(() => {
    if (isLoaded) {
      setClicked(true);
      const t = setTimeout(() => {
        if (initialFX) {
          initialFX();
        }
        setIsLoading(false);
      }, 600);
      return () => clearTimeout(t);
    }
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          <img src="/logo.png" alt="Ritesh Patil Logo" style={{ height: "40px", objectFit: "contain" }} />
        </a>
        <div className={`loaderGame ${clicked ? "loader-out" : ""}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee-container">
          <div className="loading-marquee-track">
            <span> AI/ML Engineer</span> <span>Generative AI Developer</span>
            <span> AI/ML Engineer</span> <span>Generative AI Developer</span>
          </div>
        </div>
        <div
          className={`loading-wrap ${clicked ? "loading-clicked" : ""}`}
          onMouseMove={handleMouseMove}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded ? "loading-complete" : ""}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;
