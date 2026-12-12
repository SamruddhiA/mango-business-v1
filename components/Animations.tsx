"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// All page motion lives here. Skipped entirely when the visitor prefers reduced motion.
export default function Animations() {
  useEffect(() => {
    const loader = document.getElementById("loader");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { if (loader) loader.style.display = "none"; return; }
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.set(".hero .line span", { yPercent: 110 });
      gsap.timeline()
        .to("#loader", { yPercent: -100, duration: 0.9, delay: 0.9, ease: "power3.inOut", onComplete: () => { if (loader) loader.style.display = "none"; } })
        .to(".hero .line span", { yPercent: 0, duration: 1, stagger: 0.12, ease: "power4.out" }, "-=.3")
        .from(".hero p, .hero .cta, .hero .eyebrow", { y: 24, opacity: 0, stagger: 0.1, duration: 0.8 }, "-=.6")
        .from(".float", { scale: 0.6, opacity: 0, y: 60, stagger: 0.15, duration: 1.2, ease: "back.out(1.4)" }, "-=1");
      [[".f1", -14, 6], [".f2", 12, -8], [".f3", -10, 10]].forEach(([s, y, r], i) =>
        gsap.to(s as string, { y: (y as number) * 2, rotation: r as number, duration: 3 + i, yoyo: true, repeat: -1, ease: "sine.inOut" }));
      gsap.utils.toArray<HTMLElement>(".rv").forEach((el) =>
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
      gsap.from("#ph", { clipPath: "inset(40% 20% 0 20% round 200px 200px 24px 24px)", duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: "#ph", start: "top 80%", once: true } });
      gsap.utils.toArray<HTMLElement>(".band .bg").forEach((b) =>
        gsap.fromTo(b, { yPercent: -12 }, { yPercent: 12, ease: "none", scrollTrigger: { trigger: b.parentElement, scrub: true } }));
      gsap.to(".f1", { x: 60, ease: "none", scrollTrigger: { trigger: ".hero", scrub: true, start: "top top", end: "bottom top" } });
    });
    return () => ctx.revert();
  }, []);
  return null;
}
