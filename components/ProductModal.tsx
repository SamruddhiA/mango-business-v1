"use client";
import { X } from "lucide-react";
import { inr } from "@/lib/products";
import { useStore } from "@/lib/store";
import { Mango } from "./Mango";

export default function ProductModal() {
  const { active: p, setActive, add } = useStore();
  return (
    <div className={`modal${p ? " on" : ""}`} role="dialog" aria-modal="true" aria-label="Product details" aria-hidden={!p}>
      {p && (<>
        <div className="mi"><Mango /></div>
        <div className="mb">
          <button className="x" style={{ position: "absolute", right: 14, top: 8 }} aria-label="Close" onClick={() => setActive(null)}><X /></button>
          <div className="eyebrow">{p.status}</div>
          <h3 style={{ fontSize: "2rem", margin: ".3rem 0" }}>{p.name}</h3>
          <p style={{ color: "var(--mute)" }}>{p.desc}</p>
          <ul>{p.more.map((m) => <li key={m}>{m}</li>)}</ul>
          <p><b className="price">{inr(p.price)}</b> <small style={{ color: "var(--orange)" }}>placeholder price</small></p>
          <button className="btn pri" onClick={() => add(p.id)}>Add to cart</button>
        </div>
      </>)}
    </div>
  );
}
