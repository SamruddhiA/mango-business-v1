import { MangoDefs } from "@/components/Mango";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { Story, Why, Experience, Journey, Testimonials, FAQ } from "@/components/Sections";
import Products from "@/components/Products";
import Footer from "@/components/Footer";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import CartDrawer from "@/components/CartDrawer";
import ProductModal from "@/components/ProductModal";
import Toast from "@/components/Toast";
import Animations from "@/components/Animations";

export default function Home() {
  return (
    <>
      <MangoDefs /><Loader /><Nav />
      <main><Hero /><Story /><Why /><Products /><Experience /><Journey /><Testimonials /><FAQ /></main>
      <Footer />
      <WhatsAppLink className="wa">WhatsApp</WhatsAppLink>
      <CartDrawer /><ProductModal /><Toast /><Animations />
    </>
  );
}
