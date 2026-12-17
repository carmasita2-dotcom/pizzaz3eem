import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Global scroll-reveal: auto-tags top-level content blocks and headings
 * inside <main>, then reveals them as they enter the viewport.
 * Re-runs on every route change.
 */
export function ScrollRevealProvider() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const selector = [
      "main section",
      "main h1",
      "main h2",
      "main h3",
      "main [data-auto-reveal]",
    ].join(",");

    let staggerCounter = 0;
    const applyTags = () => {
      const nodes = document.querySelectorAll<HTMLElement>(selector);
      nodes.forEach((el) => {
        if (el.hasAttribute("data-reveal")) return;
        el.setAttribute("data-reveal", el.dataset.revealAs ?? "up");
        // Slight stagger for adjacent siblings
        const delay = Math.min(staggerCounter++ * 40, 240);
        el.style.animationDelay = `${delay}ms`;
      });
      return nodes;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    // Initial pass
    staggerCounter = 0;
    applyTags().forEach((n) => observer.observe(n));

    // Watch for dynamically-added content within main
    const mo = new MutationObserver(() => {
      applyTags().forEach((n) => {
        if (!n.classList.contains("is-visible")) observer.observe(n);
      });
    });
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
