import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { 
  Phone, 
  MessageCircle, 
  BookOpen, 
  Users, 
  Clock, 
  Shield,
  Headphones,
  Calendar
} from "lucide-react";

const resources = [
  {
    icon: Phone,
    title: "Crisis Hotline",
    description: "Immediate support when you need it most",
    availability: "24/7 Available",
    action: "Call Now",
    variant: "crisis" as const,
    urgent: true
  },
  {
    icon: MessageCircle,
    title: "Live Chat Support",
    description: "Connect with a counselor through secure messaging",
    availability: "9 AM - 10 PM",
    action: "Start Chat",
    variant: "calming" as const
  },
  {
    icon: Calendar,
    title: "Book Counseling",
    description: "Schedule a one-on-one session with a licensed therapist",
    availability: "Same day available",
    action: "Schedule",
    variant: "healing" as const
  },
  {
    icon: Users,
    title: "Support Groups",
    description: "Connect with peers who understand your experiences",
    availability: "Weekly sessions",
    action: "Join Group",
    variant: "soft" as const
  },
  {
    icon: BookOpen,
    title: "Self-Help Resources",
    description: "Guided exercises, articles, and coping strategies",
    availability: "Always available",
    action: "Explore",
    variant: "soft" as const
  },
  {
    icon: Headphones,
    title: "Meditation & Mindfulness",
    description: "Guided sessions to help manage stress and anxiety",
    availability: "On-demand",
    action: "Listen",
    variant: "soft" as const
  }
];

const SupportResources = () => {
  return (
    <section id="support" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Support When You Need It
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from various support options designed to meet you wherever you are 
            in your mental health journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, index) => {
            const IconComponent = resource.icon;
            return (
              <Card 
                key={index} 
                className={`group hover:shadow-lg transition-all duration-300 ${
                  resource.urgent ? "ring-2 ring-crisis/20 shadow-lg" : ""
                }`}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg ${
                      resource.urgent 
                        ? "bg-crisis/10" 
                        : "bg-primary/10"
                    }`}>
                      <IconComponent className={`h-6 w-6 ${
                        resource.urgent 
                          ? "text-crisis" 
                          : "text-primary"
                      }`} />
                    </div>
                    {resource.urgent && (
                      <span className="text-xs bg-crisis text-white px-2 py-1 rounded-full">
                        URGENT
                      </span>
                    )}
                  </div>
                  <CardTitle className="text-xl">{resource.title}</CardTitle>
                  <CardDescription>{resource.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <Clock className="h-4 w-4" />
                    {resource.availability}
                  </div>
                  <Button 
                    variant={resource.variant} 
                    className="w-full group-hover:scale-105 transition-transform"
                  >
                    {resource.action}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-muted/50 rounded-lg p-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield className="h-6 w-6 text-trust" />
              <span className="font-medium text-foreground">Your Privacy is Protected</span>
            </div>
            <p className="text-muted-foreground">
              All conversations and interactions are confidential and comply with HIPAA regulations. 
              Your personal information is secure and never shared without your explicit consent.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportResources;