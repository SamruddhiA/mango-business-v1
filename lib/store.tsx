"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PRODUCTS, type Product } from "@/lib/products";

type Line = { id: string; q: number };
type Store = {
  lines: Line[]; count: number; total: number;
  add: (id: string) => void; inc: (id: string) => void; dec: (id: string) => void; remove: (id: string) => void;
  drawer: boolean; setDrawer: (b: boolean) => void;
  active: Product | null; setActive: (p: Product | null) => void;
  toast: string; notify: (m: string) => void; closeAll: () => void;
};
const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside StoreProvider");
  return s;
};
const KEY = "cart";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [active, setActive] = useState<Product | null>(null);
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    try {
      const raw: Line[] = JSON.parse(localStorage.getItem(KEY) || "[]");
      setLines(raw.filter((l) => PRODUCTS.some((p) => p.id === l.id) && l.q > 0));
    } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {}
  }, [lines, hydrated]);

  const notify = useCallback((m: string) => {
    setToast(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 1800);
  }, []);
  const closeAll = useCallback(() => { setDrawer(false); setActive(null); }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [closeAll]);

  const add = (id: string) => { setLines((l) => (l.some((x) => x.id === id) ? l.map((x) => (x.id === id ? { ...x, q: x.q + 1 } : x)) : [...l, { id, q: 1 }])); notify("Added to cart"); };
  const inc = (id: string) => setLines((l) => l.map((x) => (x.id === id ? { ...x, q: x.q + 1 } : x)));
  const dec = (id: string) => setLines((l) => l.map((x) => (x.id === id ? { ...x, q: x.q - 1 } : x)).filter((x) => x.q > 0));
  const remove = (id: string) => setLines((l) => l.filter((x) => x.id !== id));

  const value = useMemo<Store>(() => ({
    lines, add, inc, dec, remove, drawer, setDrawer, active, setActive, toast, notify, closeAll,
    count: lines.reduce((a, l) => a + l.q, 0),
    total: lines.reduce((a, l) => a + l.q * (PRODUCTS.find((p) => p.id === l.id)?.price ?? 0), 0),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [lines, drawer, active, toast, notify, closeAll]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
