export function MangoDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE066" /><stop offset=".55" stopColor="#FFB02E" /><stop offset="1" stopColor="#E8741A" />
        </linearGradient>
        <symbol id="mango" viewBox="0 0 100 120">
          <path d="M50 14c-4-6-1-10 6-10 0 6-2 8-6 10z" fill="#315C35" />
          <path d="M56 12c12 2 20-4 26-10-2 12-12 18-24 17z" fill="#4c8a4f" />
          <path d="M50 14c26-2 46 22 44 52-2 30-24 52-48 50C20 114 4 92 6 62 8 34 26 16 50 14z" fill="url(#mg)" />
          <path d="M26 40c6-12 16-18 26-18" stroke="#fff" strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" fill="none" />
          <ellipse cx="72" cy="86" rx="10" ry="16" fill="#E8741A" opacity=".35" />
        </symbol>
      </defs>
    </svg>
  );
}
// Swap this for <Image> with real photography when you have it.
export function Mango({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 120" aria-hidden="true"><use href="#mango" /></svg>;
}
