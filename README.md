# Konkan Alphonso storefront

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · lucide-react

## Run
    npm install
    cp .env.example .env.local     # set NEXT_PUBLIC_WA_NUMBER (country code + digits)
    npm run dev                    # http://localhost:3000
    npm run build && npm start     # production

## Where to edit
- `lib/products.ts`: products, prices (all PLACEHOLDERS), availability
- `lib/whatsapp.ts` + `.env.local`: WhatsApp number
- `components/Sections.tsx`: story, why-us, journey, testimonials (placeholders), FAQ copy
- `components/Mango.tsx`: SVG mango; replace with next/image + real photos
- `components/Animations.tsx`: all GSAP motion (disabled for reduced-motion users)
- `app/globals.css`: brand colours and styles (CSS variables at the top)
- `lib/store.tsx`: cart state, localStorage persistence

## Notes
- Checkout sends the order to WhatsApp. No payment is processed or simulated.
  Add your gateway where the "INTEGRATION PLACEHOLDER" note is in `components/CartDrawer.tsx`.
- Testimonials, certifications, contact details and policy pages are placeholders. Fill in only verified facts.
