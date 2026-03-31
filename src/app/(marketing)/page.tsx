import {
  Navbar,
  Hero,
  About,
  Features,
  TargetAudience,
  CompanyTrust,
  LandingFooter
} from "@/components/sections";
import { FloatingContact } from "@/components/ui/FloatingContact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <Hero />
      <FloatingContact />
      <About />
      <TargetAudience />
      <CompanyTrust />
      <Features />
      <LandingFooter />
    </main>
  );
}
