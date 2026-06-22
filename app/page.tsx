import { AnimationsProvider } from "@/components/AnimationsProvider";
import { LoadingScreen } from "@/components/LoadingScreen";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { MenuSection } from "@/components/MenuSection";
import { WhyUs } from "@/components/WhyUs";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { FloatingWA } from "@/components/FloatingWA";

export default function Home() {
  return (
    <AnimationsProvider>
      <LoadingScreen />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <WhyUs />
        <Testimonials />
        <Footer />
      </main>
      <FloatingWA />
    </AnimationsProvider>
  );
}
