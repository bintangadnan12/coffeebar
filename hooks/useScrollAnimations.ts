"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations() {
  useEffect(() => {
    // Fade-up batch for elements with [data-fade]
    ScrollTrigger.batch("[data-fade]", {
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, y: 44 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: "power3.out" }
        ),
      once: true,
      start: "top 92%",
    });

    // Stagger cards
    ScrollTrigger.batch("[data-card]", {
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, y: 30, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" }
        ),
      once: true,
      start: "top 94%",
    });

    // Heading reveal: clip-path slide up
    ScrollTrigger.batch("[data-reveal]", {
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 0 },
          { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.9, stagger: 0.12, ease: "power4.out" }
        ),
      once: true,
      start: "top 90%",
    });

    // Parallax on [data-parallax] — moves at 30% scroll speed
    document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || "0.3");
      gsap.to(el, {
        yPercent: speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);
}
