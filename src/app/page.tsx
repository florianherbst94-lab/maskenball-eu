import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Invitation from "@/components/sections/Invitation";
import Dresscode from "@/components/sections/Dresscode";
import Location from "@/components/sections/Location";
import Faq from "@/components/sections/Faq";
import Footer from "@/components/layout/Footer";
import KeyDivider from "@/components/ui/KeyDivider";
import HairlineDivider from "@/components/ui/HairlineDivider";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <HairlineDivider />
        <Experience />
        <KeyDivider />
        <Invitation />
        <HairlineDivider />
        <Dresscode />
        <HairlineDivider />
        <Location />
        <HairlineDivider />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
