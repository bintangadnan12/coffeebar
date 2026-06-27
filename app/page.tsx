import { AnimationsProvider } from "@/components/AnimationsProvider";
import { LoadingScreen } from "@/components/LoadingScreen";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { MenuSection } from "@/components/MenuSection";
import { WhyUs } from "@/components/WhyUs";
import { GallerySection } from "@/components/GallerySection";
import { LoyaltyPromo } from "@/components/LoyaltyPromo";
import { OrderOnline } from "@/components/OrderOnline";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { FloatingWA } from "@/components/FloatingWA";
import { CartProvider } from "@/components/CartContext";
import { MiniCart } from "@/components/MiniCart";

export default function Home() {
  return (
    <CartProvider>
      <AnimationsProvider>
        <LoadingScreen />
        <ScrollProgress />
        <Nav />
        <main>
          <Hero />
          <About />
          <MenuSection />
          <GallerySection />
          <LoyaltyPromo />
          <OrderOnline />
          <WhyUs />
          <Testimonials />
          <Footer />
        </main>
        <FloatingWA />
        <MiniCart />
      </AnimationsProvider>
    </CartProvider>
  );
}
