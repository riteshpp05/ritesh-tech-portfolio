import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";
import { MdEmail, MdPhone } from "react-icons/md";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect, useRef } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  const socialRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const social = socialRef.current;
    if (!social) return;
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) return;

    const items = Array.from(social.querySelectorAll("span")).map((span) => {
      const link = span.querySelector("a") as HTMLElement | null;
      return {
        elem: span as HTMLElement,
        link,
        mouseX: 25,
        mouseY: 25,
        currentX: 25,
        currentY: 25,
      };
    });

    let rafId = 0;
    let active = true;

    const onMouseMove = (e: MouseEvent) => {
      items.forEach((item) => {
        const rect = item.elem.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          item.mouseX = x;
          item.mouseY = y;
        } else {
          item.mouseX = rect.width / 2;
          item.mouseY = rect.height / 2;
        }
      });
    };

    const updatePositions = () => {
      if (!active) return;
      items.forEach((item) => {
        if (!item.link) return;
        item.currentX += (item.mouseX - item.currentX) * 0.1;
        item.currentY += (item.mouseY - item.currentY) * 0.1;
        item.link.style.setProperty("--siLeft", `${item.currentX}px`);
        item.link.style.setProperty("--siTop", `${item.currentY}px`);
      });
      rafId = requestAnimationFrame(updatePositions);
    };

    document.addEventListener("mousemove", onMouseMove);
    rafId = requestAnimationFrame(updatePositions);

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" id="social" ref={socialRef}>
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
