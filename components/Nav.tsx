"use client";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store";

export default function Nav() {
  const { count, setDrawer, setActive } = useStore();
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(scrollY > 40);
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    if (count && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      gsap.fromTo("#count", { scale: 1.6 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
  }, [count]);
  return (
    <nav className={solid ? "solid" : ""}>
      <a className="logo" href="#top">Konkan Alphonso <small style={{ fontWeight: 400, fontSize: ".6rem", opacity: 0.6 }}>[BRAND NAME PLACEHOLDER]</small></a>
      <div className="links"><a href="#story">Our Story</a><a href="#shop">Shop</a><a href="#journey">Journey</a><a href="#faq">FAQ</a></div>
      <button className="cartbtn" aria-label="Open cart" onClick={() => { setActive(null); setDrawer(true); }}>
        <ShoppingBag size={16} style={{ verticalAlign: "-3px", marginRight: 6 }} />Cart<span id="count">{count}</span>
      </button>
    </nav>
  );
}
