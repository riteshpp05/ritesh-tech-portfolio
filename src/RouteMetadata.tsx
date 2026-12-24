import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageHead, type Summary } from "./seo";

declare const __PROJECT_SUMMARIES__: Summary[];

export default function RouteMetadata() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    if (document.head.dataset.route === path) return;
    const template = document.createElement("template");
    template.innerHTML = pageHead(path, __PROJECT_SUMMARIES__);
    document.head.querySelectorAll("[data-page-meta]").forEach(node => node.remove());
    document.head.append(template.content);
    document.head.dataset.route = path;
    if (path !== "/") document.querySelector('link[rel="preload"][href="/Final.glb"]')?.remove();
  }, [pathname]);
  return null;
}
