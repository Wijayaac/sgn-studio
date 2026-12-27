"use client";

import { useEffect } from "react";

// Fades in every [data-fade] element the first time it scrolls into view.
// Content is only hidden once this runs, so the page still shows without JavaScript.
function FadeIn() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // leave what is already on screen (or above it) alone, so nothing blinks on load
    const hidden = Array.from(document.querySelectorAll<HTMLElement>("[data-fade]")).filter((element) => element.getBoundingClientRect().top >= window.innerHeight);
    hidden.forEach((element) => (element.style.opacity = "0"));

    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, index) => {
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          element.style.opacity = "";
          element.animate(
            [
              { opacity: 0, transform: "translateY(24px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 600, delay: index * 100, easing: "ease-out", fill: "backwards" }
          );
        });
    });
    hidden.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      hidden.forEach((element) => (element.style.opacity = ""));
    };
  }, []);

  return null;
}

export default FadeIn;
