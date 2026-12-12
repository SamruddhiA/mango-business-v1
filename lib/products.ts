export type Product = { id: string; name: string; desc: string; qty: string; price: number; status: string; more: string[] };

// PLACEHOLDER data: replace names, prices, weights and availability with your real details.
export const PRODUCTS: Product[] = [
  { id: "d1", name: "Alphonso Box — 1 Dozen", desc: "Twelve hand-selected Alphonsos.", qty: "12 pcs · [weight TBC]", price: 1500, status: "In season", more: ["Variety: Alphonso", "Origin: Konkan, Maharashtra", "[Add grade / size details]"] },
  { id: "d2", name: "Alphonso Box — 2 Dozen", desc: "Two dozen for sharing or stocking up.", qty: "24 pcs · [weight TBC]", price: 2900, status: "In season", more: ["Variety: Alphonso", "Origin: Konkan, Maharashtra", "[Add grade / size details]"] },
  { id: "fam", name: "Premium Family Box", desc: "A generous box for the whole family.", qty: "[qty TBC] · [weight TBC]", price: 4200, status: "Pre-order", more: ["Variety: Alphonso", "Origin: Konkan, Maharashtra", "[Add contents]"] },
  { id: "gift", name: "Gift Box — Premium Alphonso", desc: "Presented to gift.", qty: "[qty TBC] · gift packaging", price: 2200, status: "Pre-order", more: ["Variety: Alphonso", "Gift packaging: [describe]", "[Add details]"] },
];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
