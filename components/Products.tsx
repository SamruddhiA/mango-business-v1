"use client";
import { PRODUCTS, inr } from "@/lib/products";
import { useStore } from "@/lib/store";
import { Mango } from "./Mango";

export default function Products() {
  const { add, setActive, setDrawer } = useStore();
  return (
    <section id="shop"><div className="wrap">
      <div className="eyebrow">Shop</div><h2 className="rv">This season’s boxes.</h2>
      <p className="lead rv">Prices below are placeholders. Edit them in lib/products.ts.</p>
      <div className="prods">
        {PRODUCTS.map((p) => (
          <article key={p.id} className="prod rv" tabIndex={0} aria-label={`${p.name} details`}
            onClick={() => { setDrawer(false); setActive(p); }}
            onKeyDown={(e) => e.key === "Enter" && setActive(p)}>
            <div className="img"><Mango /><span className="tag">{p.status}</span></div>
            <div className="body">
              <h3>{p.name}</h3><p>{p.desc}</p><small>{p.qty}</small>
              <div className="row">
                <span className="price">{inr(p.price)}<small>Placeholder price</small></span>
                <button className="add" onClick={(e) => { e.stopPropagation(); add(p.id); }}>Add to cart</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div></section>
  );
}
