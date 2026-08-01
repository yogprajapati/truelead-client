import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import Hero from "@/app/components/sections/Hero";
import ProblemSection from "@/app/components/sections/ProblemSection";
import HowItWorks from "@/app/components/sections/HowItWorks";
import ValueProps from "@/app/components/sections/ValueProps";
import TrustSection from "@/app/components/sections/TrustSection";
import InstantSearch from "@/app/components/sections/InstantSearch";
import FinalCta from "@/app/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <ValueProps />
        <TrustSection />
        <InstantSearch />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
