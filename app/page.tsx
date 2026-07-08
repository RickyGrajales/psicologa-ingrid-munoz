import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Benefits from "@/components/sections/benefits";
import Process from "@/components/sections/process";
import CTA from "@/components/sections/cta";
import Contact from "@/components/sections/contact";
import WhatsAppButton from "@/components/ui/whatsapp-button";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Benefits />
        <Process />
        <CTA />
        <Contact />
      </main>

      <WhatsAppButton />

      <Footer />
    </>
  );
}