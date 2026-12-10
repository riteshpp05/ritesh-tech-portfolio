import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";
import { MdEmail, MdPhone } from "react-icons/md";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement;

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement;

      const rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = 0;
      let currentY = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = rect.width / 2;
          mouseY = rect.height / 2;
        }
      };

      document.addEventListener("mousemove", onMouseMove);

      updatePosition();

      return () => {
        elem.removeEventListener("mousemove", onMouseMove);
      };
    });
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" id="social">
        <span data-cursor="icons">
          <a
            href="https://github.com/riteshpp05"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Ritesh Patil on GitHub"
          >
            <FaGithub />
          </a>
        </span>
        <span data-cursor="icons">
          <a
            href="https://www.linkedin.com/in/ritesh-patil-32946b26b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Connect with Ritesh Patil on LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span data-cursor="icons">
          <a
            href="mailto:riteshpatil702811@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email Ritesh Patil"
          >
            <MdEmail />
          </a>
        </span>
        <span data-cursor="icons">
          <a
            href="tel:+917028111146"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Call Ritesh Patil"
          >
            <MdPhone />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href="/Ritesh_Patil.pdf"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download resume of Ritesh Patil"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
