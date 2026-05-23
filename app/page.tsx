import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Stats } from "@/components/sections/stats";
import { About } from "@/components/sections/about";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Process } from "@/components/sections/process";
import { Portfolio } from "@/components/sections/portfolio";
import { Clients } from "@/components/sections/clients";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export default function Home() {
  return (
    <main id="top" className="relative">
      <Header />
      <Hero
        heroMain="/images/kitchenimage.png"
        heroSecondaryOne="/images/kitchenlayout1.png"
        heroSecondaryTwo="/images/kitchenimage2.png"
      />
      <Services />
      <Stats />
      <About image="/images/ravindraimage.png" />
      <WhyChooseUs />
      <Process processImage="/images/6.png" />
      <Portfolio />
      <Clients />
      <Testimonials backgroundImage="/images/11.png" />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
