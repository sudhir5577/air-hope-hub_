import { Wifi, DollarSign, Smartphone, Battery, Zap, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: DollarSign,
    title: "Affordable",
    description: "Just ₹2000 - 5x cheaper than competitors",
  },
  {
    icon: Wifi,
    title: "IoT Connected",
    description: "Real-time data to your smartphone",
  },
  {
    icon: Smartphone,
    title: "Easy Setup",
    description: "Connect in under 5 minutes",
  },
  {
    icon: Battery,
    title: "Long Battery",
    description: "Up to 30 days on single charge",
  },
  {
    icon: Zap,
    title: "Instant Alerts",
    description: "Get notified of dangerous levels",
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Join communities worldwide",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Designed for Impact
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Every feature built with accessibility and affordability in mind
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="border-border hover:shadow-card transition-all duration-300 hover:-translate-y-1 bg-gradient-card animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
