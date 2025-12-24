import { useState } from "react";
import { Button } from "@/components/ui/button";
import heroProduct from "@/assets/student-product.jpg";
import PartsDialog from "./PartsDialog";

const Hero = () => {
  const [showPartsDialog, setShowPartsDialog] = useState(false);
  
  const scrollToCheckout = () => {
    const checkout = document.getElementById('checkout');
    checkout?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PartsDialog open={showPartsDialog} onOpenChange={setShowPartsDialog} />
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      <div className="container mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="text-left space-y-6 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground leading-tight">
            Clean Air for Everyone
          </h1>
          <p className="text-xl text-primary-foreground/90 leading-relaxed">
            Monitor air quality in real-time with our affordable IoT solution. 
            Built for communities that need it most.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={scrollToCheckout}
              className="shadow-elevated"
            >
              Get Yours - ₹2000
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => setShowPartsDialog(true)}
              className="bg-primary-foreground/10 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              Learn More
            </Button>
          </div>
          <div className="flex gap-8 pt-4">
            <div>
              <div className="text-3xl font-bold text-primary-foreground">Arduino</div>
              <div className="text-sm text-primary-foreground/80">Powered Platform</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-foreground">ESP32</div>
              <div className="text-sm text-primary-foreground/80">WiFi Module</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-foreground">MQ-135</div>
              <div className="text-sm text-primary-foreground/80">Air Quality Sensor</div>
            </div>
          </div>
        </div>
        <div className="relative animate-float">
          <img 
            src={heroProduct} 
            alt="Arduino-based IoT air quality monitor with ESP32 and MQ-135 sensor" 
            className="w-full h-auto rounded-2xl shadow-elevated"
          />
        </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
