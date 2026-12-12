"use client";
import type { ReactNode } from "react";
import { waLink, waOk } from "@/lib/whatsapp";
import { useStore } from "@/lib/store";

export function WhatsAppLink({ className, children, message = "Hi, I’d like to order Alphonso mangoes." }: { className?: string; children: ReactNode; message?: string }) {
  const { notify } = useStore();
  return (
    <a className={className} href={waOk ? waLink(message) : "#"} target="_blank" rel="noopener"
      onClick={(e) => { if (!waOk) { e.preventDefault(); notify("Set NEXT_PUBLIC_WA_NUMBER first"); } }}>
      {children}
    </a>
  );
}
