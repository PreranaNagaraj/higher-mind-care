import { Button } from "./ui/button";
import { Heart, Phone, Menu } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="h-8 w-8 text-teal" />
            <span className="text-xl font-bold text-foreground bg-gradient-to-r from-ocean to-teal bg-clip-text text-transparent">MindWave</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#support" className="text-muted-foreground hover:text-foreground transition-colors">Support</a>
            <a href="#resources" className="text-muted-foreground hover:text-foreground transition-colors">Resources</a>
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
            <Button variant="crisis" size="sm" className="ml-4">
              <Phone className="h-4 w-4 mr-2" />
              Crisis Help
            </Button>
          </nav>

          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="mt-4 md:hidden animate-slide-up">
            <nav className="flex flex-col gap-4 p-4 bg-muted rounded-lg">
              <a href="#support" className="text-muted-foreground hover:text-foreground transition-colors">Support</a>
              <a href="#resources" className="text-muted-foreground hover:text-foreground transition-colors">Resources</a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
              <Button variant="crisis" size="sm">
                <Phone className="h-4 w-4 mr-2" />
                Crisis Help
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;