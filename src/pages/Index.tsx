import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MoodCheck from "@/components/MoodCheck";
import SupportResources from "@/components/SupportResources";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <MoodCheck />
        <SupportResources />
      </main>
    </div>
  );
};

export default Index;