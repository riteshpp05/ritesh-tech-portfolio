import Lenis from "lenis";

let activeLenis: Lenis | null = null;

export const setActiveLenis = (instance: Lenis | null) => {
  activeLenis = instance;
};

export const getLenis = () => activeLenis;

export const stopLenis = () => {
  if (activeLenis) {
    activeLenis.stop();
  }
};

export const startLenis = () => {
  if (activeLenis) {
    activeLenis.start();
  }
};

export const scrollToLenis = (
  target: string | number | HTMLElement,
  options?: {
    offset?: number;
    duration?: number;
    immediate?: boolean;
    lock?: boolean;
  }
) => {
  if (activeLenis) {
    activeLenis.scrollTo(target, {
      duration: options?.duration ?? 1.3,
      offset: options?.offset ?? 0,
      immediate: options?.immediate ?? false,
      lock: options?.lock ?? false,
    });
  } else if (typeof target === "string") {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: "smooth" });
  }
};
