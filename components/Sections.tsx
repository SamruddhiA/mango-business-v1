import { Mango } from "./Mango";

export function Story() {
  return (
    <section id="story"><div className="wrap split">
      <div className="photo rv" id="ph"><Mango /></div>
      <div className="rv">
        <div className="eyebrow">Our Origin</div><h2>A fruit shaped by the coast.</h2>
        <p className="lead">The Konkan’s red laterite soil, sea air and monsoon rhythm are what many growers credit for the Alphonso’s fragrance and sweetness. We work with farms in this region and bring that fruit straight to you, with no long chain in between.</p>
        <p className="lead">[STORY PLACEHOLDER: add your farm names, your family’s story and how you select growers. Only include what you can stand behind.]</p>
        <div className="stats">
          <div><b>Konkan</b><span>Region of origin</span></div><div><b>Direct</b><span>Farm sourcing</span></div><div><b>[Year]</b><span>Founded — add yours</span></div>
        </div>
      </div>
    </div></section>
  );
}

const WHY = [
  ["01", "The Alphonso", "One variety, chosen for its aroma and flavour."],
  ["02", "Farm-sourced", "Bought directly from Konkan growers."],
  ["03", "Konkan origin", "Ratnagiri / Devgad — [confirm per batch]."],
  ["04", "Hand-selected", "Each box is checked before it ships."],
  ["05", "In season", "Available when the harvest is ready, not before."],
  ["06", "Transparent", "[Add certification details here only if verified.]"],
];
export function Why() {
  return (
    <section className="why"><div className="wrap">
      <div className="eyebrow">Why us</div><h2 className="rv">Six things we hold to.</h2>
      <div className="grid6">{WHY.map(([n, t, d]) => <div className="rv" key={n}><i>{n}</i><h3>{t}</h3><p>{d}</p></div>)}</div>
    </div></section>
  );
}

const BANDS = [
  ["b1", "Golden, fragrant, impossibly soft.", "[Close-up photo placeholder]"],
  ["b2", "Sliced open. Pure sunshine.", "[Cut mango / pulp photo placeholder]"],
  ["b3", "Grown under Konkan leaves.", "[Orchard photo placeholder]"],
];
export function Experience() {
  return (
    <div className="exp" aria-label="Mango experience">
      {BANDS.map(([c, h, s]) => <div className={`band ${c}`} key={c}><div className="bg" /><div><h2>{h}</h2><small>{s}</small></div></div>)}
    </div>
  );
}

const STEPS = [
  ["Sourced from Konkan farms", "We buy from growers in the region."],
  ["Carefully selected", "Mangoes are picked out by hand."],
  ["Quality inspection", "[Describe your actual checks.]"],
  ["Carefully packed", "[Describe your packaging.]"],
  ["Delivered to your door", "[Add delivery areas and timelines.]"],
];
export function Journey() {
  return (
    <section id="journey"><div className="wrap">
      <div className="eyebrow">Farm to home</div><h2 className="rv">Five careful steps.</h2>
      <div className="steps">{STEPS.map(([t, d], i) => <div className="step rv" key={t}><span className="dot">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div>
    </div></section>
  );
}

export function Testimonials() {
  return (
    <section style={{ background: "color-mix(in srgb,var(--yellow) 14%,var(--bg))" }}><div className="wrap">
      <div className="eyebrow">Testimonials</div><h2 className="rv">What customers say.</h2>
      <div className="tgrid">{[0, 1, 2].map((i) => (
        <div className="t rv" key={i}><span className="flag">PLACEHOLDER</span><blockquote>“Real customer review goes here.”</blockquote><small>— Customer name, city</small></div>
      ))}</div>
    </div></section>
  );
}

const FAQS = [
  ["What makes Alphonso mangoes special?", "Alphonso is widely loved for its aroma, smooth pulp and sweet flavour, and is often called the king of mangoes."],
  ["Where are your mangoes sourced from?", "From farms in the Konkan region of Maharashtra. [Add specific districts or farms once confirmed.]"],
  ["When is the mango season?", "Alphonso season in the Konkan typically runs from around April to June. [Confirm your dates.]"],
  ["How are mangoes packed and delivered?", "[Add your packaging and courier details.]"],
  ["How should mangoes be ripened and stored?", "Keep unripe mangoes at room temperature, away from direct sun, until they soften and smell sweet. Refrigerate once ripe to slow further ripening."],
  ["How can I place an order?", "Add boxes to your cart and send the order to us on WhatsApp. We will confirm availability and payment details with you directly."],
];
export function FAQ() {
  return (
    <section id="faq"><div className="wrap" style={{ maxWidth: 820 }}>
      <div className="eyebrow">FAQ</div><h2 className="rv">Good questions.</h2>
      {FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </div></section>
  );
}
