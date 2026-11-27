import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { QuoteWizard } from "@/components/sections/QuoteWizard";


export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <QuoteWizard />
      </main>
    </>
  );
}
