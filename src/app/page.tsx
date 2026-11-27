import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { Comparison } from "@/components/sections/Comparison";
import { Compliance } from "@/components/sections/Compliance";
import { Coverage } from "@/components/sections/Coverage";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Pests } from "@/components/sections/Pests";
import { Process } from "@/components/sections/Process";
import { QuoteWizard } from "@/components/sections/QuoteWizard";
import { Services } from "@/components/sections/Services";


export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <QuoteWizard />
        <Pests />
        <Services />
        <Comparison />
        <Compliance />
        <Process />
        <Coverage />
        <Gallery />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
