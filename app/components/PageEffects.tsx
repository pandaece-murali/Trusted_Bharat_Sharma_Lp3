"use client";

import { useEffect } from "react";

export function PageEffects() {
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      document.body.classList.add("is-loaded");
    });

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const reveals = document.querySelectorAll(".reveal");

    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window && !reduceMotion) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      reveals.forEach((el) => io?.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      io?.disconnect();
    };
  }, []);

  return null;
}
