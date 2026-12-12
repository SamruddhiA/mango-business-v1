import { WhatsAppLink } from "./WhatsAppLink";
export default function Footer() {
  return (
    <footer><div className="wrap">
      <div className="fgrid">
        <div><h3 style={{ fontSize: "1.6rem" }}>Konkan Alphonso</h3><p style={{ opacity: 0.8, maxWidth: "34ch" }}>Farm-sourced Alphonso mangoes from the Konkan. [Brand name placeholder]</p></div>
        <div><h3>Explore</h3><a href="#story">Our Story</a><a href="#shop">Shop</a><a href="#journey">Journey</a><a href="#faq">FAQ</a></div>
        <div><h3>Contact</h3><a href="#">Phone: [placeholder]</a><a href="#">Email: [placeholder]</a><a href="#">Instagram: [placeholder]</a><WhatsAppLink>Order on WhatsApp</WhatsAppLink><a href="#">Privacy Policy</a><a href="#">Terms and Conditions</a></div>
      </div>
      <div className="copy">© Konkan Alphonso. Policy pages are placeholders to be written.</div>
    </div></footer>
  );
}
