export const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? "91XXXXXXXXXX";
export const waOk = /^\d{10,15}$/.test(WA_NUMBER);
export const waLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
