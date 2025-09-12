import { Button } from "./ui/button";
import { Heart, MessageCircle, Shield } from "lucide-react";
import heroImage from "@/assets/mental-health-hero.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Peaceful mental wellness background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-2xl animate-fade-in">
          <div className="flex items-center gap-2 mb-6">
            <Heart className="h-6 w-6 text-healing" />
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Mental Health Support
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            You're Not Alone in
            <span className="text-primary block mt-2">Your Journey</span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Access professional mental health support, resources, and a caring community 
            designed specifically for higher education students. Your wellbeing matters.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" variant="calming" className="text-lg px-8">
              <MessageCircle className="h-5 w-5 mr-2" />
              Start Conversation
            </Button>
            <Button size="lg" variant="soft" className="text-lg px-8">
              <Shield className="h-5 w-5 mr-2" />
              Explore Resources
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border/50">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">Crisis Support</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-healing mb-1">Safe</div>
              <div className="text-sm text-muted-foreground">Confidential</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-calming mb-1">Free</div>
              <div className="text-sm text-muted-foreground">For Students</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;