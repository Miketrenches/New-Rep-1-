import Hero from "@/components/Hero";
import BattleArena from "@/components/BattleArena";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />
      <BattleArena />
      <Stats />
      <HowItWorks />
      <Footer />
    </div>
  );
};

export default Index;
