"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const stagger = { amount: 0.15, ease: "power1.out" };
      if (window.scrollY < 40) {
        gsap.from(".intro h1 span", {
          opacity: 0.35,
          y: 18,
          duration: 0.68,
          stagger,
          ease: "power3.out",
          clearProps: "opacity,transform",
        });
        gsap.from(".intro em svg", {
          scaleX: 0.05,
          duration: 0.55,
          transformOrigin: "left",
          ease: "power3.out",
          delay: 0.36,
        });
      }

      for (const group of [".pain-list", ".bento", ".versus"]) {
        const container = document.querySelector(group)!;
        gsap.from(container.children, {
          scrollTrigger: { trigger: container, start: "top 92%", once: true },
          stagger: { amount: 0.24, ease: "power1.out" },
          y: 20,
          opacity: 0.5,
          duration: 0.56,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
      for (const target of [".mini-chat", ".qualification"]) {
        gsap.from(`${target} > *`, {
          y: 10,
          scale: 0.98,
          opacity: 0.15,
          duration: 0.45,
          stagger: 0.32,
          ease: "power2.out",
          scrollTrigger: { trigger: target, start: "top 85%", once: true },
        });
      }
      gsap.from(".signal-art", {
        yPercent: 10,
        scrollTrigger: {
          trigger: ".closing",
          scrub: 0.45,
          start: "top bottom",
          end: "bottom center",
        },
      });
      gsap.to(".pulse", {
        strokeDashoffset: -1199,
        ease: "none",
        scrollTrigger: {
          trigger: ".closing",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    });
    mm.add(
      {
        wide: "(min-width: 901px)",
        narrow: "(max-width: 900px)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        if (ctx.conditions?.reduced) return;
        const wide = ctx.conditions?.wide;
        gsap.utils.toArray<HTMLElement>(".route-line i").forEach((line) => {
          gsap.from(line, {
            scaleX: wide ? 0 : 1,
            scaleY: wide ? 1 : 0,
            ease: "none",
            scrollTrigger: {
              trigger: line.closest("ol"),
              start: "top 85%",
              end: wide ? "top 40%" : "bottom 67%",
              scrub: 0.42,
            },
          });
        });
      },
    );
    mm.add(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      () => {
        const controls = gsap.utils.toArray<HTMLElement>(
          ".contact, .see-demo, .tile",
        );
        const cleanup = controls.map((control) => {
          const graphic = control.querySelector(
            control.matches(".tile") ? ".tile-demo" : "svg",
          );
          if (!graphic) return;
          const hover = gsap.to(graphic, {
            paused: true,
            duration: 0.21,
            ease: "power2.out",
            ...(control.matches(".nav")
              ? { x: 2, y: -2 }
              : { scale: control.matches(".tile") ? 1.025 : 1.08 }),
          });
          const enter = () => hover.play();
          const leave = () => hover.reverse();
          control.addEventListener("pointerenter", enter);
          control.addEventListener("pointerleave", leave);
          return () => {
            control.removeEventListener("pointerenter", enter);
            control.removeEventListener("pointerleave", leave);
          };
        });
        return () => cleanup.forEach((unbind) => unbind?.());
      },
    );
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    return () => mm.revert();
  });
  return null;
}
