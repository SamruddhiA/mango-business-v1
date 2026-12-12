import { Mango } from "./Mango";
export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="eyebrow">Ratnagiri · Devgad · Konkan</div>
        <h1 aria-label="Straight from the Konkan. Into your heart.">
          <span className="line"><span>Straight from</span></span>
          <span className="line"><span>the <em>Konkan.</em></span></span>
          <span className="line"><span>Into your heart.</span></span>
        </h1>
        <p>Alphonso mangoes sourced directly from Konkan farms, carefully selected and delivered to your door in season.</p>
        <div className="cta"><a className="btn pri" href="#shop">Shop Mangoes</a><a className="btn" href="#story">Our Story</a></div>
      </div>
      <Mango className="float f1" /><Mango className="float f2" /><Mango className="float f3" />
      <div className="scrollcue">Scroll ↓</div>
    </header>
  );
}
