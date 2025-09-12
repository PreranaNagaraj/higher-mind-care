import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Smile, Meh, Frown, Heart } from "lucide-react";

const moodOptions = [
  { 
    icon: Smile, 
    label: "Great", 
    value: "great", 
    color: "text-healing",
    description: "I'm feeling positive and energetic"
  },
  { 
    icon: Meh, 
    label: "Okay", 
    value: "okay", 
    color: "text-calming",
    description: "I'm doing alright, nothing special"
  },
  { 
    icon: Frown, 
    label: "Struggling", 
    value: "struggling", 
    color: "text-warmth",
    description: "I'm having a tough time"
  },
  { 
    icon: Heart, 
    label: "Need Support", 
    value: "support", 
    color: "text-crisis",
    description: "I could really use some help right now"
  }
];

const MoodCheck = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selectedMood) {
      setSubmitted(true);
      // Here you would typically send this data to your backend
    }
  };

  if (submitted) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-md mx-auto text-center animate-fade-in">
            <CardContent className="pt-6">
              <Heart className="h-12 w-12 text-healing mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Thank you for sharing</h3>
              <p className="text-muted-foreground mb-4">
                Your wellbeing matters. Based on your mood, here are some personalized resources.
              </p>
              <Button variant="calming" className="w-full">
                View Recommendations
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            How are you feeling today?
          </h2>
          <p className="text-muted-foreground">
            Take a moment to check in with yourself. Your response helps us provide better support.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-center">Mood Check-In</CardTitle>
            <CardDescription className="text-center">
              Select the option that best describes how you're feeling right now
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {moodOptions.map((mood) => {
                const IconComponent = mood.icon;
                return (
                  <button
                    key={mood.value}
                    onClick={() => setSelectedMood(mood.value)}
                    className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                      selectedMood === mood.value
                        ? "border-primary bg-primary/5 shadow-lg"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <IconComponent className={`h-8 w-8 ${mood.color}`} />
                      <div className="text-left">
                        <div className="font-medium text-foreground">{mood.label}</div>
                        <div className="text-sm text-muted-foreground">{mood.description}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            
            <Button 
              onClick={handleSubmit} 
              disabled={!selectedMood}
              variant="calming"
              className="w-full"
            >
              Submit Check-In
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default MoodCheck;