"use client";
import { useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { PRODUCTS, inr } from "@/lib/products";
import { useStore } from "@/lib/store";
import { waLink, waOk } from "@/lib/whatsapp";

export default function CartDrawer() {
  const { lines, total, drawer, active, inc, dec, remove, closeAll, notify } = useStore();
  const [chk, setChk] = useState(false);
  const [f, setF] = useState({ name: "", phone: "", address: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const send = () => {
    if (!f.name.trim() || !f.phone.trim() || !f.address.trim()) return notify("Please fill in name, phone and address");
    if (!waOk) return notify("WhatsApp number not configured yet");
    const rows = lines.map((l) => { const p = PRODUCTS.find((x) => x.id === l.id)!; return `• ${p.name} × ${l.q} = ${inr(p.price * l.q)}`; });
    const msg = `New order request\n${rows.join("\n")}\nTotal: ${inr(total)}\n\nName: ${f.name}\nPhone: ${f.phone}\nAddress: ${f.address}`;
    window.open(waLink(msg), "_blank", "noopener");
  };

  return (
    <>
      <div className={`scrim${drawer || active ? " on" : ""}`} onClick={closeAll} />
      <aside id="drawer" className={drawer ? "on" : ""} aria-label="Shopping cart" aria-hidden={!drawer}>
        <div className="dh"><h3>Your cart</h3><button className="x" aria-label="Close cart" onClick={closeAll}><X /></button></div>
        <div id="items">
          {lines.length === 0 && <p style={{ color: "var(--mute)" }}>Your cart is empty.</p>}
          {lines.map((l) => {
            const p = PRODUCTS.find((x) => x.id === l.id)!;
            return (
              <div className="it" key={l.id}>
                <b>{p.name}</b><span>{inr(p.price * l.q)}</span>
                <div className="qty">
                  <button aria-label="Decrease" onClick={() => dec(l.id)}><Minus size={14} /></button>
                  <span>{l.q}</span>
                  <button aria-label="Increase" onClick={() => inc(l.id)}><Plus size={14} /></button>
                </div>
                <button className="rm" onClick={() => remove(l.id)}>Remove</button>
              </div>
            );
          })}
        </div>
        <div className="tot"><span>Total</span><span>{inr(total)}</span></div>
        {lines.length > 0 && !chk && <button className="btn pri" style={{ width: "100%", justifyContent: "center" }} onClick={() => setChk(true)}>Checkout</button>}
        {lines.length > 0 && chk && (
          <div>
            <input placeholder="Your name" autoComplete="name" value={f.name} onChange={set("name")} />
            <input placeholder="Phone" autoComplete="tel" inputMode="tel" value={f.phone} onChange={set("phone")} />
            <input placeholder="Delivery address" autoComplete="street-address" value={f.address} onChange={set("address")} />
            <p className="note">Payment gateway: [INTEGRATION PLACEHOLDER]. No payment is taken here. Your order is sent to us on WhatsApp and we confirm it with you.</p>
            <button className="btn pri" style={{ width: "100%", justifyContent: "center" }} onClick={send}>Send order on WhatsApp</button>
          </div>
        )}
      </aside>
    </>
  );
}
